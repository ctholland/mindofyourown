# Mind Of Your Own®
Official website source for [mindofyourown.com](https://mindofyourown.com).

Mind Of Your Own® is the intellectual, educational and consulting work of Christofer Holland (C.T. Holland), exploring human intelligence, agency, learning, and the relationship between people and technology.

## Website
The site is built with HTML, CSS and JavaScript and hosted on Netlify. Shared navigation, footer and contact interfaces are maintained in `nav.js`.

| Path | Purpose |
| --- | --- |
| `index.html` | Homepage |
| `about.html` | Author and intellectual background |
| `ai-consulting.html` | Consulting services |
| `working-with-moyo.html` | Working with the practice |
| `digital-nomad.html` | Digital organization |
| `coaching.html` | Coaching and booking (`coaching-conversation.html` is the retired source; its URL redirects here) |
| `book.html`, `writing.html`, `writing-*.html` | Publications and writing |
| `podcast.html` | Podcast |
| `guide.html` | Survival Guide: source kept for future publication, not published. `/guide` redirects to Home |
| `privacy.html`, `404.html` | Privacy notice and not-found page |
| `images/web/` | Compressed WebP copies served by the pages; originals stay in `images/` |
| `images/`, `writing/` | Website assets and published resources |
| `netlify/functions/` | Server-side functions |
| `build.sh`, `netlify.toml` | Build and deployment configuration |

## Local preview
From the repository root, build the static site and serve the generated public output:

```sh
sh build.sh
python3 -m http.server 8000 --directory dist
```

Visit http://localhost:8000. Stop the server with Ctrl-C. This serves static pages only; it does not reproduce live Netlify Forms or serverless integrations. Use approved stubs or test environments for form testing.

## Deployment
Netlify runs `sh build.sh` and publishes `dist/` as configured in `netlify.toml`. The generated directory is not source code and is not committed. Verify the build output, routes, responsive layouts and affected functionality before releasing changes.

## Development workflow
GitHub is the shared, version-controlled source for local and cloud development.
* Before changing files, check `git status -sb`, `git remote -v`, and fetch the remote. If the working tree is clean and the branch is aligned, update with `git pull --ff-only`. Reconcile conflicts or local-only work before proceeding.
* Use a dedicated branch for changes, inspect the diff and stage only intended files.
* Run relevant checks and review changes before committing. Push the approved branch and merge through the agreed review process.
* Verify the deployment after approved changes reach the configured production branch. Update other working copies before beginning subsequent work.
* Never commit credentials, environment files, private archives, client information or unpublished intellectual material. A file excluded from Netlify can still be publicly visible if committed to this repository.

## Intellectual property
© Mind Of Your Own® / Christofer Holland. All rights reserved unless a specific asset or publication states otherwise. Public repository visibility is not a grant of permission to reuse the site's original content, branding or intellectual property. Third-party assets remain subject to their respective rights.
