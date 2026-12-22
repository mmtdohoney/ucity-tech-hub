# UCity Tech Hub — GitHub status

**Already published:** <https://github.com/mmtdohoney/ucity-tech-hub> (private repository, branch `main`).

This document formerly covered creating the repository. That setup is complete and no longer needs to be repeated.

- Keep the repository private while it contains UCity equipment and booth photographs.
- Use descriptive commits and test new labs before merging to `main`.
- GitHub Pages is not an authentication solution for this personal private repository.
- **Next step:** [Private Cloudflare Pages hosting instructions](PRIVATE_HOSTING.md).
- Never commit passwords, stream keys, sensitive personal information, or private network credentials.

## Local testing

Run `python tests/structure_check.py` (uses Python and Node) and `python tests/smoke.py` with Playwright + Chromium installed. No hardware control endpoints exist.
