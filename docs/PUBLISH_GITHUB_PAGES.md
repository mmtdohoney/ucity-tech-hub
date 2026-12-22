# Put UCity Tech Hub online with GitHub Pages

**Goal:** a free-to-open, read-only training website at `https://mmtdohoney.github.io/ucity-tech-hub/` without a second hosting provider. The address becomes usable only *after* Pages is enabled and deployed successfully.

The UCity Hub contains 11 browser-based training labs, troubleshooting guides, real equipment photographs, official resource links, and a pre-service checklist. Simulations do not connect to any real church devices.

## Do this on a phone or computer

1. Go to [UCity Tech Hub](https://github.com/mmtdohoney/ucity-tech-hub). Sign in to GitHub as the owner.
2. Open [Repository Settings → Pages](https://github.com/mmtdohoney/ucity-tech-hub/settings/pages). On a phone, the **Settings** tab may be inside an overflow or desktop-view menu.
3. If you can choose a source, set **Build and deployment → Source: Deploy from a branch**; **Branch: main**; **Folder: / (root)**. Tap **Save**. You do not need a build command; this site already has `index.html` in the repository root. The `.nojekyll` file tells GitHub to publish the static files unchanged.
4. If Pages is unavailable while the repository is private, open [Repository Settings](https://github.com/mmtdohoney/ucity-tech-hub/settings) → **General → Danger Zone → Change repository visibility → Public**. GitHub may require confirmation. Return to step 3.
5. GitHub will show a **Visit site** link on the Pages settings screen after publishing finishes. Check the actual link instead of assuming the URL is already online.
6. Open the site from your phone: choose **Practice labs** → **Bring back Lower Thirds**, deliberately get it wrong, use Hint, Reset, and repair it. Also check **Equipment** (images load), **Knowledge base**, and **Service checklist**.

## Public does not mean editable

- **Public GitHub repository/site** = anyone can *read* training content or click its simulated controls.
- **Editing source files** = only users granted write access to the GitHub repository. Ordinary visitors cannot commit changes.
- **Real church systems** = entirely separate. This site contains no code to log into or control the ATEM, ProPresenter, dLive, HedgeHog, or YouTube.
- Training progress, bookmarks and notes stay in that person's browser local storage; they are not shared church records.

## Before making any source files public

- [ ] Do not commit passwords, RTMP stream keys, GitHub tokens, API credentials, or private account recovery information.
- [ ] Avoid publishing staff personal phone numbers, passwords photographed on sticky notes, network admin addresses and physical access codes.
- [ ] Run `python tests/public_content_check.py` and `python tests/structure_check.py`. The text-file scanner looks for common secrets and has limitations, particularly for images. Review any uploaded photographs manually.
- [ ] Keep live device control, account credentials, and church administration out of this static training app.
- [ ] Confirm all claims about fixes distinguish **Confirmed**, **Workaround**, and **Still investigating**.

## Troubleshooting

**404 / not found:** Verify repository visibility and Pages source settings; GitHub must complete a deployment. Refresh from the link under Settings → Pages.

**Styles or images missing:** Check the URL ends in `/ucity-tech-hub/`. Static assets use relative paths and must be present under `assets/`. Confirm the latest commit passed GitHub Actions' validation job.

**Pages option not available:** GitHub Free accounts support Pages from public repositories. Some paid GitHub plans permit Pages from private repositories, but a GitHub Pages website is still publicly accessible. [GitHub Pages plan requirements](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

**Need login protection later?** Use the alternative [Cloudflare Pages + Access](PRIVATE_HOSTING.md) guide.

## Maintainers

Changes committed to `main` are automatically picked up by the branch-based Pages deployment. Keep `main` working; develop new training scenarios in branches and verify tests before merging. The website is a learning simulator, never a live-production remote-control panel.
