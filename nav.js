(function () {
  'use strict';

  var root = './';

  // ── NAV CONTENT (single source, desktop bar + mobile drawer both read this) ──
  var nav = [
    { label: 'Home', href: root + 'index.html' },
    { label: 'Consulting', children: [
        { label: 'AI Consulting', href: root + 'ai-consulting.html' },
        { label: 'Digital Organization', href: root + 'digital-nomad.html' },
        { label: 'Coaching', href: root + 'coaching.html' },
        { label: 'Working With MOYO', href: root + 'working-with-moyo.html' }
    ]},
    { label: 'Publications', children: [
        { label: 'Mind Of Your Own', href: root + 'book.html' },
        { label: 'Survival Guide for Democracy', href: root + 'guide.html' },
        { label: 'Writing', href: root + 'writing.html' }
    ]},
    { label: 'About', href: root + 'about.html' }
  ];

  function buildDesktopLinks() {
    return nav.map(function (item, i) {
      if (item.children) {
        return '<div class="dn-item dn-has-dd">' +
          '<button type="button" class="dn-link dn-parent" aria-expanded="false" aria-controls="dnMenu' + i + '">' + item.label + ' <span class="dn-chevron" aria-hidden="true">&#9662;</span></button>' +
          '<div class="dn-dd" id="dnMenu' + i + '">' +
          item.children.map(function (child) {
            return '<a href="' + child.href + '" class="dn-dd-link">' + child.label + '</a>';
          }).join('') +
          '</div>' +
        '</div>';
      }
      return '<a href="' + item.href + '" class="dn-link">' + item.label + '</a>';
    }).join('\n');
  }

  function buildMobileLinks() {
    var links = [];
    nav.forEach(function (item) {
      // A parent has no page of its own, so it is a heading here, not a link.
      links.push(item.children
        ? '<span class="ch-link ch-parent-link">' + item.label + '</span>'
        : '<a href="' + item.href + '" class="ch-link">' + item.label + '</a>');
      if (item.children) {
        item.children.forEach(function (child) {
          links.push('<a href="' + child.href + '" class="ch-link ch-sub-link">' + child.label + '</a>');
        });
      }
    });
    return links.join('\n');
  }

  // ── CSS ───────────────────────────────────────────────────
  var css = `
    .site-nav {
      position: sticky; top: 0; z-index: 9000;
      background: #000000;
      padding: 0 40px; min-height: 84px;
      display: flex; align-items: center; justify-content: space-between;
      gap: 24px;
    }
    .site-nav .nav-logo img { height: 30px; width: auto; display:block; filter:brightness(1.12); flex-shrink:0; }

    /* Desktop horizontal bar */
    .desktop-nav { display: flex; align-items: center; gap: 30px; flex: 1; justify-content: center; }
    .dn-link {
      font-family: var(--font-body, 'Inter', sans-serif);
      font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.82);
      text-decoration: none; white-space: nowrap;
    }
    .dn-link:hover { color: #8fa3e6; }
    button.dn-link { background: none; border: 0; padding: 0; margin: 0; line-height: inherit; cursor: pointer; }
    .nav-right { display: flex; align-items: center; gap: 18px; flex-shrink: 0; }

    /* Dropdown — "The Work" */
    .dn-item { position: relative; display: flex; align-items: center; }
    .dn-has-dd .dn-dd {
      display: none; position: absolute; top: 100%; left: 0;
      background: #000; border: 1px solid rgba(255,255,255,0.12);
      border-top: 2px solid #4169E1;
      min-width: 240px; z-index: 9100; padding: 6px 0;
    }
    .dn-has-dd:hover .dn-dd, .dn-has-dd.is-open .dn-dd { display: block; }
    .dn-has-dd.is-dismissed .dn-dd { display: none; }
    .site-nav a:focus-visible, .site-nav button:focus-visible, .ch-panel a:focus-visible, .ch-panel button:focus-visible {
      outline: 2px solid #8fa3e6; outline-offset: 3px;
    }
    .skip-link {
      position: fixed; top: 10px; left: 10px; z-index: 10001; padding: 12px 18px;
      background: #fff; color: #000; border-radius: 4px; text-decoration: none;
      font-family: var(--font-body, 'Inter', sans-serif); font-size: 14px; font-weight: 600;
      transform: translateY(-200%);
    }
    .skip-link:focus { transform: none; outline: 3px solid #4169E1; outline-offset: 2px; }
    main:focus { outline: none; }
    .ch-parent-link { font-weight: 600; }
    .ch-link.ch-sub-link {
      padding-left: 0;
      padding-top: 4px;
      padding-bottom: 4px;
      font-size: 0.78rem;
      color: rgba(255,255,255,0.72);
      font-weight: 400;
    }
    .ch-link.ch-sub-link::before {
      content: '•';
      margin-right: 8px;
      color: #fff;
    }
    .ch-link.ch-sub-link:hover { color: #8fa3e6; }
    .dn-chevron { font-size: 0.6em; opacity: 0.6; margin-left: 2px; vertical-align: middle; }
    /* Desktop dropdown bullets */
    .dn-dd-link {
      display: block; padding: 6px 18px 6px 4px;
      color: rgba(255,255,255,0.75); text-decoration: none;
      font-family: var(--font-body, 'Inter', sans-serif);
      font-size: 13px; font-weight: 500;
      border-bottom: 1px solid rgba(255,255,255,0.06);
      transition: color 0.15s, background 0.15s;
      white-space: nowrap;
    }
    .dn-dd-link::before {
      content: '•';
      margin-right: 8px;
      color: #fff;
    }
    .dn-dd-link:last-child { border-bottom: none; }
    .dn-dd-link:hover { color: #8fa3e6; background: rgba(65,105,225,0.08); }
    .nav-cta {
      display: inline-block; padding: 11px 22px; background: #4169E1; color: #fff;
      text-decoration: none; font-family: var(--font-body, 'Inter', sans-serif);
      font-size: 14px; font-weight: 600; border-radius: 4px; white-space: nowrap;
    }
    .nav-cta:hover { background: #5a7fff; }

    /* Hamburger (mobile only) */
    .ch-btn {
      display: none;
      width: 44px; height: 44px;
      background: transparent; border: 0; cursor: pointer;
      color: #fff;
      align-items: center; justify-content: center;
      padding: 0; flex-shrink: 0;
    }
    .ch-icon { display: block; width: 24px; height: 2px; background: currentColor; position: relative; transition: background .2s; }
    .ch-icon::before, .ch-icon::after { content: ''; position: absolute; left: 0; width: 24px; height: 2px; background: currentColor; transition: transform .25s; }
    .ch-icon::before { top: -7px; }
    .ch-icon::after  { top: 7px; }
    .ch-btn[aria-expanded="true"] .ch-icon { background: transparent; }
    .ch-btn[aria-expanded="true"] .ch-icon::before { transform: rotate(45deg) translate(5px,5px); }
    .ch-btn[aria-expanded="true"] .ch-icon::after  { transform: rotate(-45deg) translate(5px,-5px); }

    .ch-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,.6); z-index: 9998;
      opacity: 0; pointer-events: none; transition: opacity .25s;
    }
    .ch-overlay.is-open { opacity: 1; pointer-events: auto; }
    .ch-panel {
      position: fixed; top: 0; right: 0; height: 100%;
      width: min(320px, 82vw);
      background: #000000; border-left: 1px solid rgba(255,255,255,0.1);
      color: #fff; z-index: 9999;
      transform: translateX(100%);
      transition: transform .28s cubic-bezier(.4,0,.2,1), visibility 0s .28s; visibility: hidden;
      padding: 90px 30px 30px;
      overflow-y: auto; box-shadow: 0 24px 60px rgba(0,0,0,.4);
      display: none; flex-direction: column;
    }
    .ch-panel.is-open { transform: translateX(0); visibility: visible; transition-delay: 0s; }
    .ch-close {
      position: absolute; top: 18px; right: 18px; width: 44px; height: 44px;
      background: none; border: 0; color: #fff; font-size: 28px; line-height: 1; cursor: pointer;
    }
    .ch-link {
      display: block; width: 100%; padding: 13px 0;
      color: #fff; text-decoration: none;
      font-family: var(--font-body, 'Inter', sans-serif);
      font-size: 0.86rem; font-weight: 500;
      transition: color .15s;
    }
    a.ch-link:hover { color: #8fa3e6; }
    .ch-cta {
      margin-top: 24px; text-align: center;
      display: block; padding: 14px; background: #4169E1; color: #fff;
      text-decoration: none; font-weight: 600; font-size: 0.92rem; border-radius: 4px;
    }

    @media (max-width: 1080px) {
      .desktop-nav, .nav-cta.desktop-only { display: none; }
      .ch-btn { display: flex; }
      .ch-panel { display: flex; }
      .site-nav { padding: 0 20px; min-height: 68px; }
      .site-nav .nav-logo img { height: 24px; }
    }

    /* ============ SHARED FOOTER — compact ============ */
    .site-footer {
      padding: 32px 40px 24px;
      background: #000;
    }
    .sf-grid {
      max-width: 1300px; margin: 0 auto;
      display: flex; align-items: center; justify-content: space-between; gap: 30px; flex-wrap: wrap;
    }
    .sf-brand { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
    .sf-brand img { height: 20px; width: auto; filter: brightness(1.12); }
    .sf-tagline { font-family: var(--font-body, 'Inter', sans-serif); font-size: 12.5px; color: rgba(255,255,255,0.78); }
    .sf-links { display: flex; flex-wrap: wrap; gap: 8px 20px; }
    .sf-links a {
      font-family: var(--font-body, 'Inter', sans-serif); font-size: 13px; font-weight: 500;
      color: rgba(255,255,255,0.88); text-decoration: none; white-space: nowrap; transition: color 0.2s;
    }
    .sf-links a:hover { color: #6f8ded; }
    .sf-links a:focus-visible, .sf-social a:focus-visible { outline: 2px solid #8fa3e6; outline-offset: 3px; }
    .sf-right { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; max-width: 340px; }
    .sf-loop-label { font-family: var(--font-body, 'Inter', sans-serif); font-size: 12.5px; font-weight: 600; color: rgba(255,255,255,0.9); white-space: nowrap; }
    .sf-form { display: flex; gap: 6px; }
    .sf-form input {
      width: 160px; padding: 8px 12px; background: #0c0d10; border: 1px solid rgba(255,255,255,0.15);
      color: #fff; border-radius: 4px; font-size: 12.5px; font-family: var(--font-body, 'Inter', sans-serif);
    }
    .sf-form button {
      padding: 8px 16px; background: #4169E1; color: #fff; border: none; border-radius: 4px;
      font-weight: 600; font-size: 12.5px; cursor: pointer; font-family: var(--font-body, 'Inter', sans-serif); white-space: nowrap;
    }
    .sf-bottom {
      max-width: 1300px; margin: 20px auto 0; padding-top: 16px;
      font-family: var(--font-body, 'Inter', sans-serif); font-size: 12px; line-height: 1.5; color: rgba(255,255,255,0.78);
    }
    .sf-social { display: flex; gap: 4px; align-items: center; margin: 12px auto 0; max-width: 1300px; padding-bottom: 4px; }
    .sf-social a { display: flex; align-items: center; justify-content: center; width: 36px; height: 36px; color: #f5f7fc; text-decoration: none; transition: color 0.2s, filter 0.2s; }
    .sf-social a:first-child { margin-left: -8px; }
    .sf-social a:hover { color: #4169E1; filter: drop-shadow(0 0 7px rgba(65,105,225,0.55)); }
    .sf-social svg { width: 20px; height: 20px; fill: currentColor; }

    @media (max-width: 900px) {
      .sf-grid { flex-direction: column; align-items: flex-start; gap: 22px; }
      .sf-links { display: grid; grid-template-columns: 1fr 1fr; gap: 10px 24px; width: 100%; }
      .sf-right { width: 100%; flex-direction: column; align-items: flex-start; gap: 10px; }
      .sf-form { width: 100%; }
      .sf-form input { flex: 1; width: auto; }
      .site-footer { padding: 28px 24px 20px; }
    }

    /* ============ NEWSLETTER: inline footer form states ============ */
    .sf-form input:disabled, .sf-form button:disabled { opacity: 0.55; cursor: default; }
    .sf-form-message {
      font-family: var(--font-body, 'Inter', sans-serif); font-size: 12px; margin-top: 6px; width: 100%;
    }
    .sf-form-message.is-error { color: #ff8a8a; }
    .sf-success {
      font-family: var(--font-body, 'Inter', sans-serif); font-size: 13px; font-weight: 600; color: #8fa3e6;
      line-height: 1.5;
    }

    /* ============ NEWSLETTER: modal ============ */
    .nl-overlay {
      position: fixed; inset: 0; background: rgba(0,0,0,0.72); z-index: 10000;
      display: flex; align-items: center; justify-content: center; padding: 20px;
      opacity: 0; visibility: hidden; pointer-events: none; transition: opacity .2s ease, visibility 0s .2s;
    }
    .nl-overlay.is-open { opacity: 1; visibility: visible; transition-delay: 0s; pointer-events: auto; }
    .nl-modal {
      background: #000; border: 1px solid rgba(255,255,255,0.14); border-radius: 8px;
      max-width: 420px; width: 100%; padding: 40px 32px 32px; position: relative;
      box-shadow: 0 30px 90px rgba(0,0,0,0.7);
      transform: translateY(14px); transition: transform .22s ease;
    }
    .nl-overlay.is-open .nl-modal { transform: translateY(0); }
    .nl-modal-close {
      position: absolute; top: 12px; right: 12px; width: 34px; height: 34px;
      background: transparent; border: none; color: rgba(255,255,255,0.55);
      font-size: 22px; line-height: 1; cursor: pointer; border-radius: 4px;
      display: flex; align-items: center; justify-content: center;
    }
    .nl-modal-close:hover { color: #fff; background: rgba(255,255,255,0.08); }
    .nl-modal-close:focus-visible { outline: 2px solid #4169E1; outline-offset: 2px; }
    .nl-modal h3 {
      font-family: var(--font-display, 'Playfair Display', serif); font-weight: 700;
      font-size: 24px; color: #fff; margin: 0 0 22px;
    }
    .nl-modal-form { display: flex; flex-direction: column; gap: 12px; }
    .nl-modal-form input {
      padding: 13px 14px; background: #0c0d10; border: 1px solid rgba(255,255,255,0.16);
      color: #fff; border-radius: 4px; font-size: 14.5px; font-family: var(--font-body, 'Inter', sans-serif);
    }
    .nl-modal-form input:focus-visible { outline: 2px solid #4169E1; outline-offset: 1px; }
    .nl-modal-form button {
      padding: 13px; background: #4169E1; color: #fff; border: none; border-radius: 4px;
      font-weight: 600; font-size: 14.5px; cursor: pointer; font-family: var(--font-body, 'Inter', sans-serif);
    }
    .nl-modal-form button:hover { background: #5a7fff; }
    .nl-modal-form button:focus-visible { outline: 2px solid #8fa3e6; outline-offset: 2px; }
    .nl-modal-form button:disabled { opacity: 0.6; cursor: default; }
    .nl-modal-privacy { font-size: 12px; line-height: 1.5; color: rgba(255,255,255,0.78); margin: 16px 0 0; font-family: var(--font-body, 'Inter', sans-serif); }
    .nl-modal-message { font-size: 13.5px; margin-top: 16px; font-family: var(--font-body, 'Inter', sans-serif); }
    .nl-modal-message.is-error { color: #ff8a8a; }
    .nl-modal-message.is-success { color: #8fa3e6; font-weight: 600; }
    .nl-modal h3 sup, .sf-success sup, .nl-modal-message sup { font-size: 0.6em; }

    @media (max-width: 480px) {
      .nl-modal { padding: 34px 22px 26px; }
    }

    /* ============ CONTACT MODAL ============ */
    .cm-overlay {
      position: fixed; inset: 0; z-index: 9999;
      background: rgba(0,0,0,0.88);
      display: flex; align-items: center; justify-content: center;
      padding: 20px;
      opacity: 0; visibility: hidden; pointer-events: none;
      transition: opacity 0.22s ease, visibility 0s 0.22s;
    }
    .cm-overlay.is-open { opacity: 1; visibility: visible; transition-delay: 0s; pointer-events: all; }
    .cm-box {
      position: relative; width: 100%; max-width: 540px;
      background: #0b0b10; border: 1px solid rgba(255,255,255,0.10);
      border-radius: 4px; padding: 48px 44px 40px;
      max-height: 90vh; overflow-y: auto;
      transform: translateY(12px);
      transition: transform 0.22s ease;
    }
    .cm-overlay.is-open .cm-box { transform: translateY(0); }
    .cm-accent-bar {
      position: absolute; top: 0; left: 0; right: 0; height: 3px;
      border-radius: 4px 4px 0 0;
    }
    .cm-accent-blue { background: #4169E1; }
    .cm-accent-teal { background: #3ecdc4; }
    .cm-close {
      position: absolute; top: 16px; right: 18px;
      background: none; border: none; color: rgba(255,255,255,0.72);
      font-size: 22px; cursor: pointer; line-height: 1; padding: 4px 8px;
      font-family: var(--font-body,'Inter',sans-serif);
      transition: color 0.15s;
    }
    .cm-close:hover { color: #fff; }
    .cm-eyebrow {
      font-family: var(--font-label,'Oswald',sans-serif);
      font-size: 10px; font-weight: 600; letter-spacing: 0.22em;
      text-transform: uppercase; color: #8fa3e6; margin: 0 0 10px;
    }
    .cm-eyebrow-teal { color: #3ecdc4; }
    .cm-hed {
      font-family: var(--font-display,'Playfair Display',serif);
      font-size: 26px; font-weight: 700; color: #fff;
      margin: 0 0 28px; line-height: 1.2;
    }
    .cm-sub { font-size: 14px; color: rgba(255,255,255,0.55); margin: -18px 0 24px; }
    .cm-notice { font-size: 13.5px; line-height: 1.55; color: rgba(255,255,255,0.84); margin: -10px 0 22px; }
    .cm-privacy { font-size: 12.5px; line-height: 1.5; color: rgba(255,255,255,0.78); margin: 8px 0 0; }
    .cm-form-inner { display: none; }
    .cm-form-inner.is-active { display: block; }
    .cm-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 16px; }
    .cm-field { margin-bottom: 16px; }
    .cm-field label, .cm-field .cm-group-label {
      display: block; font-family: var(--font-label,'Oswald',sans-serif);
      font-size: 9.5px; font-weight: 600; letter-spacing: 0.18em;
      text-transform: uppercase; color: rgba(255,255,255,0.72);
      margin-bottom: 7px;
    }
    .cm-field input[type="text"],
    .cm-field input[type="email"],
    .cm-field textarea {
      width: 100%; padding: 10px 14px;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 3px; color: #fff; font-size: 14px;
      font-family: var(--font-body,'Inter',sans-serif);
      transition: border-color 0.15s;
    }
    .cm-field input:focus, .cm-field textarea:focus {
      outline: none; border-color: rgba(65,105,225,0.55);
    }
    .cm-field textarea { resize: vertical; min-height: 80px; }
    .cm-radio-row { display: flex; gap: 20px; flex-wrap: wrap; padding-top: 4px; }
    .cm-radio, .cm-check {
      display: flex; align-items: center; gap: 8px;
      font-size: 13.5px; color: rgba(255,255,255,0.75);
      font-family: var(--font-body,'Inter',sans-serif); cursor: pointer;
    }
    /* .cm-field label (small caps heading) must not restyle option labels */
    .cm-field label.cm-radio, .cm-field label.cm-check {
      display: flex; margin: 0; font-family: var(--font-body,'Inter',sans-serif); font-size: 13.5px; font-weight: 400;
      letter-spacing: normal; text-transform: none; color: rgba(255,255,255,0.84);
    }
    .cm-check input, .cm-radio input { flex-shrink: 0; }
    .cm-radio input, .cm-check input { accent-color: #4169E1; width: 15px; height: 15px; cursor: pointer; }
    .cm-check-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px; padding-top: 4px; }
    .cm-hidden { display: none; }
    .cm-submit {
      display: block; width: 100%; padding: 14px;
      background: #4169E1; color: #fff; border: none; border-radius: 3px;
      font-family: var(--font-body,'Inter',sans-serif);
      font-size: 13px; font-weight: 700; letter-spacing: 0.06em;
      text-transform: uppercase; cursor: pointer; margin-top: 8px;
      transition: background 0.2s;
    }
    .cm-submit:hover { background: #5a7fff; }
    .cm-submit:disabled { opacity: 0.55; cursor: default; }
    .cm-submit-teal { background: #3ecdc4; color: #000; }
    .cm-submit-teal:hover { background: #52ddd4; }
    .cm-status { font-size: 13px; margin-top: 14px; text-align: center; min-height: 20px; font-family: var(--font-body,'Inter',sans-serif); }
    .cm-status.is-success { color: #8fa3e6; font-weight: 600; }
    .cm-status.is-error { color: #ff8a8a; }

    .cm-field input[aria-invalid="true"], .cm-field textarea[aria-invalid="true"] { border-color: #ff8a8a; }
    .cm-field input:focus-visible, .cm-field textarea:focus-visible, .cm-radio input:focus-visible, .cm-check input:focus-visible,
    .cm-submit:focus-visible, .cm-close:focus-visible { outline: 2px solid #8fa3e6; outline-offset: 2px; }
    .cm-field .cm-req { text-transform: none; letter-spacing: 0.04em; font-weight: 500; }
    .cm-privacy a, .nl-modal-privacy a, .sf-privacy a { color: #8fa3e6; }
    .sf-privacy { font-family: var(--font-body, 'Inter', sans-serif); font-size: 12px; line-height: 1.5; color: rgba(255,255,255,0.78); margin: 0; width: 100%; }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto !important; }
      .ch-panel, .ch-overlay, .nl-overlay, .nl-modal, .cm-overlay, .cm-box { transition: none !important; }
    }

    @media (max-width: 560px) {
      .cm-box { padding: 40px 24px 32px; }
      .cm-row { grid-template-columns: 1fr; }
      .cm-check-grid { grid-template-columns: 1fr; }
    }
  `;

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // ── BUILD NAV HTML ────────────────────────────────────────
  var navHTML =
    '<header class="site-nav">' +
      '<div class="nav-logo"><a href="' + root + 'index.html"><img src="' + root + 'images/web/moyo-wordmark-white.webp" width="540" height="68" alt="Mind Of Your Own, home"></a></div>' +
      '<nav class="desktop-nav" aria-label="Primary">' + buildDesktopLinks() + '</nav>' +
      '<div class="nav-right">' +
        '<a href="#" class="nav-cta desktop-only" data-contact-modal="general">Get Started</a>' +
      '</div>' +
      '<button class="ch-btn" id="chBtn" aria-label="Open menu" aria-expanded="false" aria-controls="chPanel">' +
        '<span class="ch-icon" aria-hidden="true"></span>' +
      '</button>' +
    '</header>' +
    '<div class="ch-overlay" id="chOverlay"></div>' +
    '<nav class="ch-panel" id="chPanel" aria-label="Mobile">' +
      '<button type="button" class="ch-close" id="chClose" aria-label="Close menu">&times;</button>' +
      buildMobileLinks() +
      '<a href="#" class="ch-cta" data-contact-modal="general">Get Started</a>' +
    '</nav>';

  var mainEl = document.querySelector('main');
  if (mainEl) {
    if (!mainEl.id) mainEl.id = 'main';
    mainEl.setAttribute('tabindex', '-1');
    navHTML = '<a class="skip-link" href="#' + mainEl.id + '">Skip to content</a>' + navHTML;
  }

  var navWrapper = document.createElement('div');
  navWrapper.innerHTML = navHTML;
  var firstChild = document.body.firstChild;
  while (navWrapper.firstChild) {
    document.body.insertBefore(navWrapper.firstChild, firstChild);
  }

  // ── BUILD FOOTER HTML ─────────────────────────────────────
  var footerHTML =
    '<footer class="site-footer">' +
      '<div class="sf-grid">' +
        '<div class="sf-brand">' +
          '<img src="' + root + 'images/web/moyo-wordmark-white.webp" width="540" height="68" alt="Mind Of Your Own">' +
          '<span class="sf-tagline">A more conscious world is possible.</span>' +
        '</div>' +
        '<div class="sf-links">' +
          '<a href="' + root + 'podcast.html">Podcast</a>' +
          '<a href="' + root + 'podcast.html#interviews">Interviews</a>' +
          '<a href="mailto:info@mindofyourown.com">Contact</a>' +
          '<a href="#newsletter" data-newsletter-modal>Newsletter</a>' +
          '<a href="' + root + 'privacy.html">Privacy</a>' +
        '</div>' +
        '<div class="sf-right" id="newsletter">' +
          '<span class="sf-loop-label">Stay in the loop.</span>' +
          '<form class="sf-form" id="sfForm" novalidate>' +
            '<input type="email" id="sfEmail" placeholder="Your email" aria-label="Email address" required>' +
            '<button type="submit" id="sfSubmit">Join</button>' +
          '</form>' +
          '<div class="sf-form-message" id="sfMessage" role="status" aria-live="polite"></div>' +
          '<p class="sf-privacy">Your email joins the Mind Of Your Own&reg; list (Mailchimp). Unsubscribe anytime. <a href="' + root + 'privacy.html">Privacy</a></p>' +
        '</div>' +
      '</div>' +
      '<div class="sf-social">' +
      '<a href="https://www.youtube.com/@mindofyourown" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a>' +
      '<a href="https://www.instagram.com/mindofyourownofficial" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg></a>' +
      '<a href="https://www.facebook.com/mindofyourownofficial" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>' +
      '<a href="https://www.tiktok.com/@mindofyourown" target="_blank" rel="noopener" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg></a>' +
    '</div>' +
    '<div class="sf-bottom">&copy; 2026 Mind Of Your Own&reg;. Fairfield and Company, LLC</div>' +
    '</footer>' +
    '<div class="nl-overlay" id="nlOverlay">' +
      '<div class="nl-modal" id="nlModal" role="dialog" aria-modal="true" aria-labelledby="nlModalTitle">' +
        '<button type="button" class="nl-modal-close" id="nlModalClose" aria-label="Close">&times;</button>' +
        '<h3 id="nlModalTitle">Join Mind Of Your Own<sup>&reg;</sup></h3>' +
        '<form class="nl-modal-form" id="nlModalForm" novalidate>' +
          '<input type="email" id="nlModalEmail" placeholder="Your email" aria-label="Email address" required>' +
          '<button type="submit" id="nlModalSubmit">Join</button>' +
        '</form>' +
        '<p class="nl-modal-privacy" id="nlModalPrivacy">Free to join. Your email goes to the Mind Of Your Own&reg; mailing list (Mailchimp). Unsubscribe anytime. <a href="' + root + 'privacy.html">Privacy</a></p>' +
        '<div class="nl-modal-message" id="nlModalMessage" role="status" aria-live="polite"></div>' +
      '</div>' +
    '</div>';

  document.body.insertAdjacentHTML('beforeend', footerHTML);


  // ── PERSON SCHEMA (SEO) ──────────────────────────────────
  (function(){
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      "name": "Christofer Holland",
      "alternateName": ["Christopher Holland", "C.T. Holland", "CT Holland"],
      "jobTitle": "AI Consultant, Workflow Strategist & Educator",
      "url": "https://mindofyourown.com",
      "sameAs": [
        "https://www.youtube.com/@mindofyourown",
        "https://www.instagram.com/mindofyourownofficial",
        "https://www.facebook.com/mindofyourownofficial",
        "https://www.tiktok.com/@mindofyourown"
      ]
    });
    document.head.appendChild(s);
  })();
  // ── METRICOOL TRACKER ───────────────────────────────────
  (function(){
    function loadScript(a){var b=document.getElementsByTagName('head')[0],c=document.createElement('script');c.type='text/javascript',c.src='https://tracker.metricool.com/resources/be.js',c.onreadystatechange=a,c.onload=a,b.appendChild(c)}
    loadScript(function(){beTracker.t({hash:'7ad1598b115b8e4998488f0095f44bd5'})});
  })();

  var skip = document.querySelector('.skip-link');
  if (skip) skip.addEventListener('click', function (e) {
    e.preventDefault();
    mainEl.focus();
    mainEl.scrollIntoView();
  });

  // ── KEYBOARD HELPERS ──────────────────────────────────────
  function focusableIn(box) {
    return Array.prototype.filter.call(
      box.querySelectorAll('a[href], button, input, textarea, [tabindex]:not([tabindex="-1"])'),
      function (el) { return !el.disabled && el.offsetParent !== null; }
    );
  }
  // Keeps Tab inside an open dialog or drawer.
  function trapTab(e, box) {
    if (e.key !== 'Tab') return;
    var f = focusableIn(box);
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !box.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (document.activeElement === last || !box.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
  }

  // ── DESKTOP DROPDOWNS: hover, click, touch and keyboard ───
  var dropdowns = Array.prototype.slice.call(document.querySelectorAll('.dn-has-dd'));
  function setDropdown(dd, open) {
    dd.classList.toggle('is-open', open);
    dd.querySelector('.dn-parent').setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  dropdowns.forEach(function (dd) {
    var parent = dd.querySelector('.dn-parent');
    // Mouse: hover opens. Touch and keyboard: the button toggles.
    dd.addEventListener('pointerenter', function (e) {
      dd.classList.remove('is-dismissed');
      if (e.pointerType === 'mouse') setDropdown(dd, true);
    });
    dd.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse') setDropdown(dd, false);
    });
    parent.addEventListener('click', function (e) {
      var byMouse = e.detail > 0 && e.pointerType === 'mouse';
      var open = byMouse || !dd.classList.contains('is-open');
      dropdowns.forEach(function (o) { if (o !== dd) setDropdown(o, false); });
      dd.classList.toggle('is-dismissed', !open);
      setDropdown(dd, open);
    });
    dd.addEventListener('focusout', function (e) {
      if (!dd.contains(e.relatedTarget)) setDropdown(dd, false);
    });
    dd.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && dd.classList.contains('is-open')) {
        parent.focus();
        dd.classList.add('is-dismissed');
        setDropdown(dd, false);
      }
    });
  });
  document.addEventListener('click', function (e) {
    dropdowns.forEach(function (dd) { if (!dd.contains(e.target)) setDropdown(dd, false); });
  });

  // ── WIRE UP MOBILE DRAWER ─────────────────────────────────
  var btn = document.getElementById('chBtn');
  var panel = document.getElementById('chPanel');
  var overlay = document.getElementById('chOverlay');

  function openNav() {
    panel.classList.add('is-open');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    btn.setAttribute('aria-expanded', 'true');
    document.getElementById('chClose').focus();
  }
  function closeNav() {
    if (!panel.classList.contains('is-open')) return;
    panel.classList.remove('is-open');
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  }
  document.getElementById('chClose').addEventListener('click', closeNav);
  panel.addEventListener('keydown', function (e) { trapTab(e, panel); });

  btn.addEventListener('click', function () {
    btn.getAttribute('aria-expanded') === 'true' ? closeNav() : openNav();
  });
  overlay.addEventListener('click', closeNav);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });
  panel.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeNav);
  });

  // ── NEWSLETTER: shared helpers ────────────────────────────
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function isValidEmail(email) {
    return EMAIL_RE.test(email);
  }

  // Honest outcome text from the subscribe function's `result`. Never claims a subscription
  // that did not happen. Returns { joined: bool, html: string }.
  function listOutcome(data) {
    var r = data && data.result;
    if (r === 'subscribed') return { joined: true, html: 'You&rsquo;re in. Welcome to Mind Of Your Own<sup>&reg;</sup>.' };
    if (r === 'already_subscribed') return { joined: true, html: 'You&rsquo;re already on the list.' };
    if (r === 'confirmation_sent') return { joined: true, html: 'Check your inbox. I sent a confirmation email, and you rejoin the list once you confirm it.' };
    if (r === 'pending') return { joined: true, html: 'A confirmation email is already waiting in your inbox. Open it to finish joining.' };
    return { joined: false, html: 'This address could not be added to the list. Email info@mindofyourown.com and I will sort it out.' };
  }

  function submitEmail(email) {
    return fetch('/.netlify/functions/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, tags: ['Newsletter'] })
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        return { ok: res.ok, data: data };
      });
    });
  }

  // ── NEWSLETTER: inline footer form ────────────────────────
  var sfForm = document.getElementById('sfForm');
  var sfEmail = document.getElementById('sfEmail');
  var sfSubmit = document.getElementById('sfSubmit');
  var sfMessage = document.getElementById('sfMessage');

  if (sfForm) {
    sfForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = sfEmail.value.trim();

      sfMessage.textContent = '';
      sfMessage.className = 'sf-form-message';

      if (!isValidEmail(email)) {
        sfMessage.textContent = 'Please enter a valid email address.';
        sfMessage.className = 'sf-form-message is-error';
        return;
      }

      var originalLabel = sfSubmit.textContent;
      sfSubmit.disabled = true;
      sfEmail.disabled = true;
      sfSubmit.textContent = '...';

      submitEmail(email).then(function (result) {
        var sfOut = listOutcome(result.data);
        if (result.ok && sfOut.joined) {
          var loopLabel = document.querySelector('.sf-loop-label');
          if (loopLabel) loopLabel.style.display = 'none';
          sfForm.outerHTML = '<span class="sf-success">' + sfOut.html + '</span>';
        } else if (result.ok) {
          sfSubmit.disabled = false;
          sfEmail.disabled = false;
          sfSubmit.textContent = originalLabel;
          sfMessage.innerHTML = sfOut.html;
          sfMessage.className = 'sf-form-message is-error';
        } else {
          sfSubmit.disabled = false;
          sfEmail.disabled = false;
          sfSubmit.textContent = originalLabel;
          sfMessage.textContent = (result.data && result.data.error) || 'Something went wrong. Please try again.';
          sfMessage.className = 'sf-form-message is-error';
        }
      }).catch(function () {
        sfSubmit.disabled = false;
        sfEmail.disabled = false;
        sfSubmit.textContent = originalLabel;
        sfMessage.textContent = 'Something went wrong. Please try again.';
        sfMessage.className = 'sf-form-message is-error';
      });
    });
  }

  // ── NEWSLETTER: modal ──────────────────────────────────────
  var nlOverlay = document.getElementById('nlOverlay');
  var nlModal = document.getElementById('nlModal');
  var nlClose = document.getElementById('nlModalClose');
  var nlForm = document.getElementById('nlModalForm');
  var nlEmail = document.getElementById('nlModalEmail');
  var nlSubmit = document.getElementById('nlModalSubmit');
  var nlPrivacy = document.getElementById('nlModalPrivacy');
  var nlMessage = document.getElementById('nlModalMessage');
  var nlLastFocused = null;

  function nlKeydown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    trapTab(e, nlModal);
  }

  function openModal() {
    nlLastFocused = document.activeElement;
    nlOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    (nlForm.style.display === 'none' ? nlClose : nlEmail).focus();
    document.addEventListener('keydown', nlKeydown);
  }

  function closeModal() {
    nlOverlay.classList.remove('is-open');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', nlKeydown);
    if (nlLastFocused && typeof nlLastFocused.focus === 'function') {
      nlLastFocused.focus();
    }
  }

  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-newsletter-modal]')) return;
    e.preventDefault();
    openModal();
  });
  if (nlClose) nlClose.addEventListener('click', closeModal);
  if (nlOverlay) {
    nlOverlay.addEventListener('click', function (e) {
      if (e.target === nlOverlay) closeModal();
    });
  }

  if (nlForm) {
    nlForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = nlEmail.value.trim();

      nlMessage.textContent = '';
      nlMessage.className = 'nl-modal-message';

      if (!isValidEmail(email)) {
        nlMessage.textContent = 'Please enter a valid email address.';
        nlMessage.className = 'nl-modal-message is-error';
        return;
      }

      var originalLabel = nlSubmit.textContent;
      nlSubmit.disabled = true;
      nlEmail.disabled = true;
      nlSubmit.textContent = '...';

      submitEmail(email).then(function (result) {
        var nlOut = listOutcome(result.data);
        if (result.ok && nlOut.joined) {
          nlForm.style.display = 'none';
          if (nlPrivacy) nlPrivacy.style.display = 'none';
          nlMessage.innerHTML = nlOut.html;
          nlMessage.className = 'nl-modal-message is-success';
        } else if (result.ok) {
          nlSubmit.disabled = false;
          nlEmail.disabled = false;
          nlSubmit.textContent = originalLabel;
          nlMessage.innerHTML = nlOut.html;
          nlMessage.className = 'nl-modal-message is-error';
        } else {
          nlSubmit.disabled = false;
          nlEmail.disabled = false;
          nlSubmit.textContent = originalLabel;
          nlMessage.textContent = (result.data && result.data.error) || 'Something went wrong. Please try again.';
          nlMessage.className = 'nl-modal-message is-error';
        }
      }).catch(function () {
        nlSubmit.disabled = false;
        nlEmail.disabled = false;
        nlSubmit.textContent = originalLabel;
        nlMessage.textContent = 'Something went wrong. Please try again.';
        nlMessage.className = 'nl-modal-message is-error';
      });
    });
  }

  // ── CONTACT MODAL ─────────────────────────────────────────
  var contactModalHTML =
    '<div class="cm-overlay" id="cmOverlay" role="dialog" aria-modal="true" aria-hidden="true">' +
      '<div class="cm-box">' +
        '<button class="cm-close" id="cmClose" aria-label="Close">&times;</button>' +

        // AI Consulting
        '<div class="cm-form-inner" id="cmf-ai-consulting">' +
          '<div class="cm-accent-bar cm-accent-blue"></div>' +
          '<p class="cm-eyebrow">AI Consulting &mdash; Work With Me</p>' +
          '<h2 class="cm-hed">Let\u2019s talk AI.</h2>' +
          '<p class="cm-notice">Request an introductory conversation. Please don\u2019t include confidential information, passwords, financial account details or sensitive business records in this form.</p>' +
          '<div class="cm-row">' +
            '<div class="cm-field"><label>Name <span class="cm-req">(required)</span></label><input type="text" name="name" autocomplete="name" placeholder="Your name" required></div>' +
            '<div class="cm-field"><label>Email <span class="cm-req">(required)</span></label><input type="email" name="email" autocomplete="email" placeholder="your@email.com" required></div>' +
          '</div>' +
          '<div class="cm-field"><label>I am a</label>' +
            '<div class="cm-radio-row">' +
              '<label class="cm-radio"><input type="radio" name="client-type" value="Individual"> Individual</label>' +
              '<label class="cm-radio"><input type="radio" name="client-type" value="Organization"> Organization</label>' +
            '</div>' +
          '</div>' +
          '<div class="cm-field"><label>What are you working on?</label><textarea name="message" rows="4" placeholder="Tell me what\u2019s going on. No need to be formal."></textarea></div>' +
          '<div class="cm-field"><label class="cm-check"><input type="checkbox" name="newsletter-optin" data-consent> Also send me occasional updates from Mind Of Your Own&reg;. Optional.</label><p class="cm-privacy">Your name, email and message are sent through Netlify Forms and delivered to me by email so I can respond. Your email is added to the Mind Of Your Own&reg; mailing list (Mailchimp) only if you check this box. You can unsubscribe at any time. <a href="' + root + 'privacy.html">Privacy</a></p></div>' +
          '<button class="cm-submit" type="button" data-cm-submit>Send My Inquiry \u2192</button>' +
          '<div class="cm-status" role="status" aria-live="polite"></div>' +
        '</div>' +

        // Digital Organization (internal key, form name and Mailchimp tag stay 'digital-nomad')
        '<div class="cm-form-inner" id="cmf-digital-nomad">' +
          '<div class="cm-accent-bar cm-accent-teal"></div>' +
          '<p class="cm-eyebrow cm-eyebrow-teal">Digital Organization &mdash; Work With Me</p>' +
          '<h2 class="cm-hed">Let\u2019s get organized.</h2>' +
          '<div class="cm-row">' +
            '<div class="cm-field"><label>Name <span class="cm-req">(required)</span></label><input type="text" name="name" autocomplete="name" placeholder="Your name" required></div>' +
            '<div class="cm-field"><label>Email <span class="cm-req">(required)</span></label><input type="email" name="email" autocomplete="email" placeholder="your@email.com" required></div>' +
          '</div>' +
          '<div class="cm-field"><label>Platform</label>' +
            '<div class="cm-radio-row">' +
              '<label class="cm-radio"><input type="radio" name="platform" value="Mac"> Mac</label>' +
              '<label class="cm-radio"><input type="radio" name="platform" value="Windows"> Windows</label>' +
              '<label class="cm-radio"><input type="radio" name="platform" value="Both"> Both</label>' +
            '</div>' +
          '</div>' +
          '<div class="cm-field"><label>What needs organizing?</label>' +
            '<div class="cm-check-grid">' +
              '<label class="cm-check"><input type="checkbox" value="Files & Documents"> Files &amp; Documents</label>' +
              '<label class="cm-check"><input type="checkbox" value="Email & Inbox"> Email &amp; Inbox</label>' +
              '<label class="cm-check"><input type="checkbox" value="Projects & Research"> Projects &amp; Research</label>' +
              '<label class="cm-check"><input type="checkbox" value="Creative Archive"> Creative Archive</label>' +
              '<label class="cm-check"><input type="checkbox" value="AI Workflow Setup"> AI Workflow Setup</label>' +
            '</div>' +
          '</div>' +
          '<div class="cm-field"><label>Tell me about your situation</label><textarea name="message" rows="3" placeholder="What\u2019s the biggest pain point right now?"></textarea></div>' +
          '<div class="cm-field"><label class="cm-check"><input type="checkbox" name="newsletter-optin" data-consent> Also send me occasional updates from Mind Of Your Own&reg;. Optional.</label><p class="cm-privacy">Your name, email and message are sent through Netlify Forms and delivered to me by email so I can respond. Your email is added to the Mind Of Your Own&reg; mailing list (Mailchimp) only if you check this box. You can unsubscribe at any time. <a href="' + root + 'privacy.html">Privacy</a></p></div>' +
          '<button class="cm-submit cm-submit-teal" type="button" data-cm-submit>Send My Inquiry \u2192</button>' +
          '<div class="cm-status" role="status" aria-live="polite"></div>' +
        '</div>' +

        // General
        '<div class="cm-form-inner" id="cmf-general">' +
          '<div class="cm-accent-bar cm-accent-blue"></div>' +
          '<p class="cm-eyebrow">Get Started</p>' +
          '<h2 class="cm-hed">Let\u2019s connect.</h2>' +
          '<div class="cm-row">' +
            '<div class="cm-field"><label>Name <span class="cm-req">(required)</span></label><input type="text" name="name" autocomplete="name" placeholder="Your name" required></div>' +
            '<div class="cm-field"><label>Email <span class="cm-req">(required)</span></label><input type="email" name="email" autocomplete="email" placeholder="your@email.com" required></div>' +
          '</div>' +
          '<div class="cm-field"><label>What\u2019s on your mind?</label><textarea name="message" rows="3" placeholder="No need to be formal."></textarea></div>' +
          '<div class="cm-field"><label class="cm-check"><input type="checkbox" name="newsletter-optin" data-consent> Also send me occasional updates from Mind Of Your Own&reg;. Optional.</label><p class="cm-privacy">Your name, email and message are sent through Netlify Forms and delivered to me by email so I can respond. Your email is added to the Mind Of Your Own&reg; mailing list (Mailchimp) only if you check this box. You can unsubscribe at any time. <a href="' + root + 'privacy.html">Privacy</a></p></div>' +
          '<button class="cm-submit" type="button" data-cm-submit>Send \u2192</button>' +
          '<div class="cm-status" role="status" aria-live="polite"></div>' +
        '</div>' +

        // Book
        '<div class="cm-form-inner" id="cmf-book">' +
          '<div class="cm-accent-bar cm-accent-blue"></div>' +
          '<p class="cm-eyebrow">Mind Of Your Own\u00ae \u2014 The Book</p>' +
          '<h2 class="cm-hed">Get notified when it drops.</h2>' +
          '<p class="cm-sub">The full framework. In development now.</p>' +
          '<div class="cm-row">' +
            '<div class="cm-field"><label>Name <span class="cm-req">(required)</span></label><input type="text" name="name" autocomplete="name" placeholder="Your name" required></div>' +
            '<div class="cm-field"><label>Email <span class="cm-req">(required)</span></label><input type="email" name="email" autocomplete="email" placeholder="your@email.com" required></div>' +
          '</div>' +
          '<p class="cm-privacy">Submitting adds your name and email to the Mind Of Your Own&reg; mailing list (Mailchimp) so I can tell you when the book is available. You can unsubscribe at any time. <a href="' + root + 'privacy.html">Privacy</a></p>' +
          '<button class="cm-submit" type="button" data-cm-submit>Notify Me \u2192</button>' +
          '<div class="cm-status" role="status" aria-live="polite"></div>' +
        '</div>' +

        // Coaching
        '<div class="cm-form-inner" id="cmf-coaching">' +
          '<div class="cm-accent-bar cm-accent-blue"></div>' +
          '<p class="cm-eyebrow">C.T. Holland \u2014 Coaching</p>' +
          '<h2 class="cm-hed">Let\u2019s talk.</h2>' +
          '<div class="cm-row">' +
            '<div class="cm-field"><label>Name <span class="cm-req">(required)</span></label><input type="text" name="name" autocomplete="name" placeholder="Your name" required></div>' +
            '<div class="cm-field"><label>Email <span class="cm-req">(required)</span></label><input type="email" name="email" autocomplete="email" placeholder="your@email.com" required></div>' +
          '</div>' +
          '<div class="cm-field"><label>Session length</label>' +
            '<div class="cm-radio-row">' +
              '<label class="cm-radio"><input type="radio" name="session-type" value="Coaching, 30 minutes"> 30 minutes</label>' +
              '<label class="cm-radio"><input type="radio" name="session-type" value="Coaching, 60 minutes"> 60 minutes</label>' +
              '<label class="cm-radio"><input type="radio" name="session-type" value="Not sure yet"> Not sure yet</label>' +
            '</div>' +
          '</div>' +
          '<div class="cm-field"><label>What\u2019s bringing you here?</label><textarea name="message" rows="4" placeholder="No agenda required. Tell me what\u2019s on your mind, or leave this blank."></textarea></div>' +
          '<div class="cm-field"><label class="cm-check"><input type="checkbox" name="newsletter-optin" data-consent> Also send me occasional updates from Mind Of Your Own&reg;. Optional.</label><p class="cm-privacy">Your name, email and message are sent through Netlify Forms and delivered to me by email so I can respond. Your email is added to the Mind Of Your Own&reg; mailing list (Mailchimp) only if you check this box. You can unsubscribe at any time. <a href="' + root + 'privacy.html">Privacy</a></p></div>' +
          '<button class="cm-submit" type="button" data-cm-submit>Send \u2192</button>' +
          '<div class="cm-status" role="status" aria-live="polite"></div>' +
        '</div>' +

      '</div>' +
    '</div>';

  document.body.insertAdjacentHTML('beforeend', contactModalHTML);

  // Connect every visible label to its field, and every radio/checkbox set to its group label.
  document.querySelectorAll('#cmOverlay .cm-form-inner').forEach(function (form) {
    var hed = form.querySelector('.cm-hed');
    hed.id = form.id + '-title';
    form.querySelectorAll('.cm-field').forEach(function (field, i) {
      var label = field.querySelector('label:not(.cm-check):not(.cm-radio)');
      if (!label) return;
      var group = field.querySelector('.cm-radio-row, .cm-check-grid');
      var control = field.querySelector('input[type="text"], input[type="email"], textarea');
      if (group) {
        var span = document.createElement('span');
        span.className = 'cm-group-label';
        span.id = form.id + '-g' + i;
        span.innerHTML = label.innerHTML;
        label.replaceWith(span);
        group.setAttribute('role', 'group');
        group.setAttribute('aria-labelledby', span.id);
      } else if (control) {
        control.id = form.id + '-' + control.name;
        label.htmlFor = control.id;
      }
    });
  });

  var cmOverlay = document.getElementById('cmOverlay');
  var cmBox = cmOverlay.querySelector('.cm-box');
  var cmLastFocused = null;
  var cmClose = document.getElementById('cmClose');
  var cmCurrentType = null;

  // Tag map
  var CM_TAGS = {
    'ai-consulting': ['AI Consulting Inquiry'],
    'digital-nomad': ['Digital Nomad'],
    'general':       ['General Inquiry'],
    'book':          ['Book Notification'],
    'coaching':      ['Coaching Inquiry']
  };

  // Netlify form names for email notification
  var CM_FORM_NAMES = {
    'ai-consulting': 'ai-consulting-inquiry',
    'digital-nomad': 'digital-nomad-inquiry',
    'general':       'general-inquiry',
    'book':          'book-notification',
    'coaching':      'coaching-inquiry'
  };

  window.openContactModal = function(type) {
    // Hide all form variants
    document.querySelectorAll('.cm-form-inner').forEach(function(f) {
      f.classList.remove('is-active');
    });
    // Show requested variant
    var target = document.getElementById('cmf-' + type);
    if (!target) return;
    target.classList.add('is-active');
    // Reset status + fields
    target.querySelector('.cm-status').textContent = '';
    target.querySelector('.cm-status').className = 'cm-status';
    var btn = target.querySelector('[data-cm-submit]');
    if (btn) { btn.disabled = false; btn.textContent = btn.getAttribute('data-original-text') || btn.textContent; }
    target.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
    cmCurrentType = type;
    cmLastFocused = document.activeElement;
    cmOverlay.setAttribute('aria-labelledby', target.id + '-title');
    cmOverlay.classList.add('is-open');
    cmOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // Focus first input
    var firstInput = target.querySelector('input, textarea');
    if (firstInput) setTimeout(function() { firstInput.focus(); }, 60);
  };

  function closeContactModal() {
    cmOverlay.classList.remove('is-open');
    cmOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    cmCurrentType = null;
    if (cmLastFocused && cmLastFocused.focus) cmLastFocused.focus();
  }

  cmClose.addEventListener('click', closeContactModal);
  cmOverlay.addEventListener('click', function(e) { if (e.target === cmOverlay) closeContactModal(); });
  document.addEventListener('keydown', function(e) { if (e.key === 'Escape' && cmOverlay.classList.contains('is-open')) closeContactModal(); });
  cmBox.addEventListener('keydown', function(e) {
    trapTab(e, cmBox);
    // The fields are not inside a <form>, so Enter in a text field sends it here.
    if (e.key === 'Enter' && e.target.matches('input[type="text"], input[type="email"]')) {
      e.preventDefault();
      e.target.closest('.cm-form-inner').querySelector('[data-cm-submit]').click();
    }
  });

  // Wire data-contact-modal triggers (including Get Started nav CTA)
  document.addEventListener('click', function(e) {
    var trigger = e.target.closest('[data-contact-modal]');
    if (trigger) {
      e.preventDefault();
      window.openContactModal(trigger.getAttribute('data-contact-modal'));
    }
  });

  // Shared reset: clears typed values only. Never touches the value attribute of
  // radios/checkboxes (clearing those broke every later submit in the same page visit).
  function cmResetForm(formEl) {
    formEl.querySelectorAll('input[type="text"], input[type="email"], textarea').forEach(function(i) { i.value = ''; });
    formEl.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach(function(i) { i.checked = false; });
  }

  // Form submission handler
  document.querySelectorAll('.cm-form-inner').forEach(function(formEl) {
    var submitBtn = formEl.querySelector('[data-cm-submit]');
    if (!submitBtn) return;
    submitBtn.setAttribute('data-original-text', submitBtn.textContent);

    submitBtn.addEventListener('click', function() {
      var type = cmCurrentType;
      var nameInput = formEl.querySelector('input[name="name"]');
      var emailInput = formEl.querySelector('input[name="email"]');
      var messageInput = formEl.querySelector('textarea[name="message"]');
      var statusEl = formEl.querySelector('.cm-status');

      var name = nameInput ? nameInput.value.trim() : '';
      var email = emailInput ? emailInput.value.trim() : '';
      var message = messageInput ? messageInput.value.trim() : '';

      // Validation: the fields marked required
      var badName = !name;
      var badEmail = !isValidEmail(email);
      nameInput.setAttribute('aria-invalid', badName ? 'true' : 'false');
      emailInput.setAttribute('aria-invalid', badEmail ? 'true' : 'false');
      if (badName || badEmail) {
        statusEl.textContent = badName && badEmail ? 'Please enter your name and a valid email address.'
          : badName ? 'Please enter your name.' : 'Please enter a valid email address.';
        statusEl.className = 'cm-status is-error';
        (badName ? nameInput : emailInput).focus();
        return;
      }

      // Inquiry forms with a consent checkbox: the inquiry is delivered through Netlify Forms;
      // the newsletter list (Mailchimp) is joined only when the sender opts in.
      var consentBox = formEl.querySelector('input[data-consent]');
      if (consentBox) {
        var optedIn = consentBox.checked;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending\u2026';
        statusEl.textContent = '';
        statusEl.className = 'cm-status';
        var cRadios = [];
        formEl.querySelectorAll('input[type="radio"]:checked').forEach(function(r) { cRadios.push(r.value); });
        var cMessage = message;
        if (cRadios.length) cMessage += '\n\nPlatform/Type: ' + cRadios.join(', ');
        var cInterests = [];
        formEl.querySelectorAll('input[type="checkbox"]:checked:not([data-consent])').forEach(function(cb) { cInterests.push(cb.value); });
        if (cInterests.length) cMessage += '\nInterests: ' + cInterests.join(', ');
        cMessage += '\nNewsletter opt-in: ' + (optedIn ? 'Yes' : 'No');
        var cBody = 'form-name=' + encodeURIComponent(CM_FORM_NAMES[type] || 'general-inquiry') +
          '&name=' + encodeURIComponent(name) +
          '&email=' + encodeURIComponent(email) +
          '&message=' + encodeURIComponent(cMessage);
        fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: cBody
        })
        .then(function(r) { if (!r.ok) { throw new Error('inquiry not delivered'); } })
        .then(function() {
          if (!optedIn) return null;
          // Inquiry is already delivered. The list signup is separate: any failure here is reported honestly and never undoes the inquiry.
          return fetch('/.netlify/functions/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, name: name, tags: (CM_TAGS[type] || []) })
          }).then(function(r) { return r.json(); }).catch(function() { return { result: 'failed' }; });
        })
        .then(function(listData) {
          cmResetForm(formEl);
          var note = '';
          if (optedIn) { var lo = listOutcome(listData); note = lo.joined ? ' ' + lo.html.replace(/<sup>.*?<\/sup>/g, '&reg;') : ' Your inquiry was sent, but the newsletter signup did not complete.'; }
          statusEl.innerHTML = 'Got it &mdash; I&rsquo;ll be in touch soon.' + note;
          statusEl.className = 'cm-status is-success';
          submitBtn.textContent = 'Sent \u2713';
        })
        .catch(function() {
          statusEl.textContent = 'Something went wrong. Email info@mindofyourown.com directly.';
          statusEl.className = 'cm-status is-error';
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.getAttribute('data-original-text');
        });
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending\u2026';
      statusEl.textContent = '';
      statusEl.className = 'cm-status';

      // Collect checked interests/tracks
      var extras = [];
      formEl.querySelectorAll('input[type="checkbox"]:checked').forEach(function(cb) {
        extras.push(cb.value);
      });
      var radioVals = [];
      formEl.querySelectorAll('input[type="radio"]:checked').forEach(function(r) {
        radioVals.push(r.value);
      });

      var tags = (CM_TAGS[type] || []);

      // Build message with extras
      var fullMessage = message;
      if (radioVals.length) fullMessage += '\n\nPlatform/Type: ' + radioVals.join(', ');
      if (extras.length) fullMessage += '\nInterests: ' + extras.join(', ');

      // Submit to Netlify Forms (email notification)
      var formName = CM_FORM_NAMES[type] || 'general-inquiry';
      var netlifyBody = 'form-name=' + encodeURIComponent(formName) +
        '&name=' + encodeURIComponent(name) +
        '&email=' + encodeURIComponent(email) +
        '&message=' + encodeURIComponent(fullMessage);
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: netlifyBody
      }).catch(function() {}); // fire and forget — email notification

      // Submit to Mailchimp via function
      fetch('/.netlify/functions/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, name: name, tags: tags })
      })
      .then(function(r) { return r.json(); })
      .then(function(data) {
        if (data.success) {
          cmResetForm(formEl);
          statusEl.innerHTML = listOutcome(data).html;
          statusEl.className = 'cm-status is-success';
          submitBtn.textContent = 'Sent \u2713';
        } else {
          statusEl.textContent = 'Something went wrong. Email info@mindofyourown.com directly.';
          statusEl.className = 'cm-status is-error';
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.getAttribute('data-original-text');
        }
      })
      .catch(function() {
        statusEl.textContent = 'Something went wrong. Email info@mindofyourown.com directly.';
        statusEl.className = 'cm-status is-error';
        submitBtn.disabled = false;
        submitBtn.textContent = submitBtn.getAttribute('data-original-text');
      });
    });
  });

})();
