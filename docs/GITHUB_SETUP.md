# UCity Tech Hub — publishing status

Repository: <https://github.com/mmtdohoney/ucity-tech-hub> (branch `main`). The website code and 11 interactive labs are already committed.

**Recommended next step:** [Publish the site with GitHub Pages](PUBLISH_GITHUB_PAGES.md). It has the fewest moving parts: enable Pages from **main / (root)**. If your plan does not support Pages while the repo is private, switch to **Public** first. The website is read-only to visitors; they cannot edit the church's ProPresenter or ATEM.

Do not store passwords, stream keys, access tokens, credentials, or staff private information in this repo. The automated scanner is an extra check, not a guarantee.

**Optional alternative:** [Cloudflare Access hosting](PRIVATE_HOSTING.md) if public site access is ever undesirable.

Local tests: `python tests/structure_check.py`, `python tests/public_content_check.py`, and `python tests/smoke.py` where Playwright is available.
