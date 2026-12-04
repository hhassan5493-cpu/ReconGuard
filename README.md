# ReconGuard

ReconGuard is a responsive, browser-based security learning workspace for authorised reviews.

## Features
- E.164 phone-number format validation (not a carrier or identity lookup)
- Local APK text/manifest review for exported components, HTTP URLs, and possible secret patterns
- Safe, read-only Android ADB command reference
- Local-network audit guidance for networks you own or administer
- Responsive layout for mobile and desktop

## Run locally
No build tools or Python packages are required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For best results, use a local static server or GitHub Pages. The app uses no backend and performs text analysis in your browser.

## Important limitations
- It does not decompile APK binaries. Supply text extracted by tools you are authorised to use.
- It does not automatically scan phones, networks, or phone-number databases.
- It does not intercept traffic, install certificates, bypass certificate pinning, evade root checks, or disable debugger detection.
- Findings are heuristic hints, not proof of a vulnerability.
- Never test systems, apps, accounts, or networks without permission.

## Deploy with GitHub Pages
After uploading the files to a GitHub repository:
1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and `/ (root)`.
4. Save and wait for GitHub Pages to publish the site.
