# UCity Tech Hub — GitHub publishing instructions

## What is already ready

The project is a static HTML/CSS/JavaScript site: `index.html`, `assets/`, `docs/`, `.github/`, and `README.md`. The project ZIP is a transport format, not the file to host. It has no live equipment connections or API keys. Local browser settings do not sync between users.

## One-time setup needed in GitHub

1. Sign in to the appropriate account at https://github.com/new.
2. Set owner to the intended account, repository name to `ucity-tech-hub`, visibility to **Private**.
3. **Do not** pre-create README, `.gitignore`, or a license—the project contains the first two, and licensing should be decided separately.
4. Create the repository.
5. In GitHub's Installed GitHub Apps settings, grant the connected ChatGPT GitHub app access to `ucity-tech-hub` if the app is configured for selected repositories. Details: https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps.
6. Once the app can access the repository, the project code may be published in versioned commits. A straightforward manual alternative is **Add file → Upload files** in GitHub; upload the **extracted project contents** (including the `assets` folder) and commit to `main`. Github's guidance: https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository.
7. Confirm `README.md`, `index.html`, JS, CSS, and the `.jpg` images are present. Uploading the ZIP alone will **not** create a functioning website.

## Site visibility warning

A private GitHub repository protects the source from unauthorized viewers but **does not guarantee private GitHub Pages hosting**. In normal cases GitHub Pages websites are publicly accessible even when built from private repos. Do **not** turn on GitHub Pages for this photo-containing site until UCity approves its visibility and chooses a hosting/access-control plan. Reference: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site.

## After publishing

- Keep changes in small commits with descriptions like `Add simulated TX troubleshooting` or `Fix ProPresenter navigation`.
- Treat UCity's Google Doc as an existing companion, not an automatically synced source.
- Never commit credentials, YouTube stream keys, Wi-Fi passwords, IP-access secrets, staff personal data, or internal security instructions.
- Review all images for private information before ever making the site public.
- Run `python tests/smoke.py` when Chromium + Playwright are installed, or verify the Practice labs manually in a browser.

## Hosting

The user can view the site locally by opening `index.html` without publishing a website. If shared remote access is required, choose secure hosting with actual sign-in instead of assuming a private repository hides its GitHub Pages site.
