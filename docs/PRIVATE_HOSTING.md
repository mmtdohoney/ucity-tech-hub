# UCity Tech Hub — OPTIONAL private hosting launch checklist

> Public read-only GitHub Pages is now the recommended low-friction route. See [the public publishing guide](PUBLISH_GITHUB_PAGES.md). This Cloudflare setup is only needed if UCity later wants a login-protected website.

**Status: GitHub code is private; the website is NOT live yet.**

## Why not simply enable GitHub Pages?

GitHub Pages is normally public, even when the source repository is private. GitHub's privately published Pages feature is restricted to qualifying Enterprise Cloud organization repositories. Do not enable Pages on this repository expecting privacy.

## Safer route: Cloudflare Pages + Cloudflare Access

Cloudflare Pages connects to a private GitHub repository and automatically redeploys on new commits. **A private source repository alone does not hide the resulting Pages website.** Cloudflare Access must be configured separately for **the production `project.pages.dev` domain AND any preview deployments**.

To prevent accidental exposure during the initial setup, this repo ships with a safe-by-default `scripts/build_site.py`:

- Without `UCITY_SITE_RELEASE`, the build outputs only a generic **holding page**, with **no internal photos, articles, or lab code**.
- Only when `UCITY_SITE_RELEASE=full` is set does the build include the training application and photos.
- The full build intentionally excludes the `docs/`, `tests/`, `.github/` directories, and repository README.
- `robots.txt`, `X-Robots-Tag: noindex`, and other headers are added for defense in depth. **They do not create access control.**

### One-time setup

1. Create or log into a Cloudflare account at <https://dash.cloudflare.com/>. Cloudflare has a Zero Trust Free plan; review current terms and seat limits.
2. Go to **Workers & Pages → Create application → Pages → Import an existing Git repository**. If the interface promotes Workers Builds, choose the Pages Git integration flow. Authorize **Cloudflare Workers & Pages** to access only `mmtdohoney/ucity-tech-hub` in GitHub.
3. Select the private repo, project name `ucity-tech-hub` (or another available unique name), **Production branch `main`**, framework **None**. Use **Build command `python3 scripts/build_site.py`**, **Build output directory `dist`**, Root directory `/` (repository root). **Do NOT set `UCITY_SITE_RELEASE=full` yet.** Click Save and Deploy.
4. Check the deployed URL. It should show only **“UCity Tech Hub — preparing for a private launch”**. Nothing about the church's internal equipment or staff should be visible yet. If it instead shows actual equipment, stop and remove that deployment.
5. Open your Pages project → **Settings → General → Enable access policy**. This initially protects *preview URLs only*.
6. To protect the **main production `project.pages.dev` URL too**, follow Cloudflare's specific **Known issues → Enable Access on your `*.pages.dev` domain** instructions: go from the new preview policy to Manage → Access → Applications → Configure; change the **Public hostname Subdomain** from `*` to blank, save, then return and enable the preview policy again. You should have **TWO** Access policies: the production hostname and the wildcard preview hostnames.
7. Configure Allow policies for explicitly approved UCity volunteer email addresses (or a controlled group), not `Everyone`. Test with an allowed account and with a **private/incognito browser that is not signed in**. The latter should be blocked on BOTH the production URL and a preview URL, **before continuing**.
8. Only after both routes are confirmed protected, add the **production and preview** build variable `UCITY_SITE_RELEASE=full` under **Settings → Variables and Secrets**. Trigger a new build (e.g., retry/redeploy or a subsequent Git commit). Confirm the training homepage loads for authorized volunteers and requires sign-in in an incognito browser.
9. If attaching a custom domain, configure and TEST a separate Access application protecting that hostname. Do not assume `pages.dev` policies also cover custom domains.

### Configuration card

| Setting | Value |
|---|---|
| Git provider | GitHub, private repo `mmtdohoney/ucity-tech-hub` |
| Production branch | `main` |
| Framework | None / static HTML |
| Build command | `python3 scripts/build_site.py` |
| Build output directory | `dist` |
| Root directory | repository root `/` |
| Initial release variable | **Leave `UCITY_SITE_RELEASE` unset** (holding page) |
| After Access verified | `UCITY_SITE_RELEASE=full` (production and previews) |

### Verification before sharing a link

- [ ] Holding page appears before protection is configured.
- [ ] Production `*.pages.dev` blocked without login.
- [ ] Preview `*.<project>.pages.dev` blocked without login.
- [ ] Only approved UCity emails or identity groups can log in.
- [ ] No unapproved staff information, credentials, private network addresses or stream keys in static files.
- [ ] Full site with 11 simulators loads after Access is enabled.
- [ ] Phone testing and external links verified.

### Official references

- Cloudflare Pages Git integration: <https://developers.cloudflare.com/pages/get-started/git-integration/>
- Cloudflare Pages access preview warning: <https://developers.cloudflare.com/pages/configuration/preview-deployments/>
- Protect **production** `pages.dev` too: <https://developers.cloudflare.com/pages/platform/known-issues/#enable-access-on-your-pagesdev-domain>
- Build variables: <https://developers.cloudflare.com/pages/configuration/build-configuration/>
- GitHub Pages visibility: <https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites>

If UCity wants truly public training content later, publish a separately reviewed, sanitized *public edition*, not the internal project by accident.
