// netlify/functions/subscribe.js
//
// Adds a contact to the "Mind Of Your Own® Newsletter" Mailchimp audience and
// applies allowlisted tags. It preserves existing subscription preferences.
//
// Behavior
//   New contact       -> created as "subscribed" (single opt-in), with first/last
//                        name when supplied, then tagged.
//   Existing contact  -> names are never overwritten and status is never silently changed.
//                        A previously unsubscribed contact who explicitly asks to rejoin is set
//                        to "pending": Mailchimp sends a confirmation email and they rejoin only
//                        by confirming. Cleaned/archived contacts are left alone.
//   The JSON response carries `result` (subscribed | already_subscribed | confirmation_sent |
//   pending | unavailable) so the page never claims a subscription that did not happen.
//   Repeat submission -> same contact (md5 of lowercase email), no duplicate; tags are
//                        idempotent.
//   Tag failure       -> never fails the signup; logged only.
//
// Callers decide WHEN to call this. The site calls it only for explicit list signups
// (footer / newsletter modal, book notification) and for inquiry forms when the sender
// ticks the optional newsletter box. An inquiry alone never reaches this function.
//
// Live at: https://mindofyourown.com/.netlify/functions/subscribe
//
// Required Netlify environment variables (never in code):
//   MAILCHIMP_API_KEY, MAILCHIMP_AUDIENCE_ID, MAILCHIMP_SERVER_PREFIX

const crypto = require('crypto');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SAFE_ERROR = 'Something went wrong. Please try again.';
const INVALID_EMAIL_ERROR = 'Please enter a valid email address.';

// Only these tags can be applied. Anything else sent by a browser is dropped.
const ALLOWED_TAGS = [
  'Newsletter',
  'Book Notification',
  'AI Consulting Inquiry',
  'Digital Nomad',
  'General Inquiry',
  'Coaching Inquiry'
];

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function cleanName(raw) {
  var n = String(raw || '').replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!n) return null;
  var parts = n.split(' ');
  var first = parts.shift().slice(0, 50);
  var last = parts.join(' ').slice(0, 50);
  return { FNAME: first, LNAME: last };
}

function cleanTags(raw) {
  if (!Array.isArray(raw)) return [];
  var out = [];
  raw.forEach(function (t) {
    var s = String(t || '').trim();
    if (ALLOWED_TAGS.indexOf(s) !== -1 && out.indexOf(s) === -1) out.push(s);
  });
  return out;
}

exports.handler = async function (event) {
  if (event.httpMethod === 'OPTIONS') return respond(204, null);
  if (event.httpMethod !== 'POST') {
    return respond(405, { error: 'Method not allowed.', code: 'METHOD_NOT_ALLOWED' });
  }

  var email, name, tags;
  try {
    var body = JSON.parse(event.body || '{}');
    email = String(body.email || '').trim().toLowerCase();
    name = cleanName(body.name);
    tags = cleanTags(body.tags);
  } catch (parseErr) {
    return respond(400, { error: INVALID_EMAIL_ERROR, code: 'BAD_REQUEST' });
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    return respond(400, { error: INVALID_EMAIL_ERROR, code: 'INVALID_EMAIL' });
  }

  var API_KEY = process.env.MAILCHIMP_API_KEY;
  var AUDIENCE_ID = process.env.MAILCHIMP_AUDIENCE_ID;
  var SERVER_PREFIX = process.env.MAILCHIMP_SERVER_PREFIX;

  if (!API_KEY || !AUDIENCE_ID || !SERVER_PREFIX) {
    console.error('subscribe: missing one or more Mailchimp environment variables.', {
      hasKey: !!API_KEY, hasAudience: !!AUDIENCE_ID, hasPrefix: !!SERVER_PREFIX
    });
    return respond(500, { error: SAFE_ERROR, code: 'CONFIG_MISSING' });
  }

  var hash = crypto.createHash('md5').update(email).digest('hex');
  var base = 'https://' + SERVER_PREFIX + '.api.mailchimp.com/3.0/lists/' + AUDIENCE_ID + '/members/' + hash;
  var headers = {
    'Authorization': 'Basic ' + Buffer.from('anystring:' + API_KEY).toString('base64'),
    'Content-Type': 'application/json'
  };

  try {
    // 1. Does this contact already exist? (404 = new)
    var getRes = await fetch(base, { method: 'GET', headers: headers });
    var exists, member = null;
    if (getRes.status === 404) exists = false;
    else if (getRes.ok) { exists = true; member = await getRes.json().catch(function () { return {}; }); }
    else {
      console.error('subscribe: member lookup failed', { status: getRes.status });
      return respond(400, { error: SAFE_ERROR, code: 'MAILCHIMP_REJECTED' });
    }

    // 2. Outcome by current status. Callers only reach this function on an explicit signup
    //    or an opted-in inquiry, so the person has asked to join.
    //    new            -> created "subscribed" (single opt-in)                 result: subscribed
    //    subscribed     -> untouched                                            result: already_subscribed
    //    pending        -> untouched (confirmation already outstanding)         result: pending
    //    unsubscribed   -> set to "pending": Mailchimp emails a confirmation;   result: confirmation_sent
    //                      they rejoin only if they click it (their earlier
    //                      choice is never silently reversed)
    //    cleaned / archived / other -> untouched                                result: unavailable
    var result;
    if (!exists) {
      var payload = { email_address: email, status_if_new: 'subscribed' };
      if (name) {
        payload.merge_fields = { FNAME: name.FNAME };
        if (name.LNAME) payload.merge_fields.LNAME = name.LNAME;
      }
      var putRes = await fetch(base, { method: 'PUT', headers: headers, body: JSON.stringify(payload) });
      if (!putRes.ok && payload.merge_fields) {
        // Audience may not accept the name fields; retry without them rather than lose the signup.
        delete payload.merge_fields;
        putRes = await fetch(base, { method: 'PUT', headers: headers, body: JSON.stringify(payload) });
      }
      if (!putRes.ok) {
        var d = await putRes.json().catch(function () { return {}; });
        console.error('subscribe: Mailchimp rejected the request', { status: putRes.status, title: d.title, detail: d.detail });
        return respond(400, { error: SAFE_ERROR, code: 'MAILCHIMP_REJECTED' });
      }
      result = 'subscribed';
    } else {
      var st = member && member.status;
      if (st === 'subscribed') result = 'already_subscribed';
      else if (st === 'pending') result = 'pending';
      else if (st === 'unsubscribed') {
        var rePut = await fetch(base, { method: 'PUT', headers: headers, body: JSON.stringify({ email_address: email, status: 'pending' }) });
        if (rePut.ok) result = 'confirmation_sent';
        else {
          var rd = await rePut.json().catch(function () { return {}; });
          console.error('subscribe: confirmation request rejected', { status: rePut.status, title: rd.title, detail: rd.detail });
          result = 'unavailable';
        }
      } else result = 'unavailable';
    }

    // 3. Tags. Best effort: a tag failure never fails the signup.
    if (tags.length && result !== 'unavailable') {
      try {
        var tagRes = await fetch(base + '/tags', {
          method: 'POST',
          headers: headers,
          body: JSON.stringify({ tags: tags.map(function (t) { return { name: t, status: 'active' }; }) })
        });
        if (!tagRes.ok) console.error('subscribe: tagging failed', { status: tagRes.status });
      } catch (tagErr) {
        console.error('subscribe: tagging request failed', tagErr && tagErr.message);
      }
    }

    if (result === 'unavailable') return respond(200, { success: false, result: result });
    return respond(200, { success: true, result: result });
  } catch (networkErr) {
    console.error('subscribe: request to Mailchimp failed', networkErr && networkErr.message);
    return respond(500, { error: SAFE_ERROR, code: 'NETWORK_ERROR' });
  }
};

function respond(statusCode, jsonBody) {
  return {
    statusCode: statusCode,
    headers: Object.assign({ 'Content-Type': 'application/json' }, CORS_HEADERS),
    body: jsonBody === null ? '' : JSON.stringify(jsonBody)
  };
}
