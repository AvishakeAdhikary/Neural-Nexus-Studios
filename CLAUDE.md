@AGENTS.md

## Claude Code specifics

- Run the site with knowledge before judging a page: `npm run knowledge` needs `PKB_SOURCE`
  (see AGENTS.md); without it the dev server and build fail by design.
- Verify UI changes with `npm run lint`, `npm run build` and `npm test`, then look at the pages
  at 390 and 1440 px.
- A wrong studio fact is fixed in `personal-knowledge-base`, never patched here.
