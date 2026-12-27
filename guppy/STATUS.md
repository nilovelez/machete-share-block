# Status

Version 1.2.0 is published on WordPress.org (SVN r3895079, `tags/1.2.0`; git tag `v1.2.0`): https://wordpress.org/plugins/machete-share-block/. New in it: the text of the buttons can be shown always, only on desktop (the default) or never, the buttons are 40px high, and X goes first.

**Status:** inactive: released and working. The next changes are in Machete, in its own backlog.

Notes:

- `build/` ships the production build (`npm run build`). 0.1.0 shipped a development build.
- Pending work is in `BACKLOG.md`; how the project works and its history, in `docs/HANDOFF.md`.

## Log

Newest entries first. One per work session, brief.

- 2026-12-27: Set the MIME type of the two PNG icons in SVN to `image/png` (r3895871, committed by Nilo). Nothing pending here until Machete 5.5 is published.
- 2026-12-27: Released 1.2.0: SVN r3895079, committed by Nilo. The package that WordPress.org serves is identical to the git release.
- 2026-12-27: Prepared 1.2.0: "Show text" with three options, buttons 40px high, X first, icons of the same size and lighter HTML, to match Machete 5.5. Details in `docs/HANDOFF.md`.
- 2026-12-26: Released 1.1.0: SVN r3894017, committed by Nilo. The package that WordPress.org serves is identical to the git release.
- 2026-12-26: Prepared 1.1.0: system font, 16px by default, styles protected from the theme, and PHP 8.2 as the minimum. Decided with Nilo that this plugin and Machete stay independent. Details in `docs/HANDOFF.md`.
- 2026-12-25: Added the blueprint of the live preview for the WordPress.org page, tested on playground.wordpress.net. Nilo committed it to SVN (r3891528) and made the button public.
- 2026-12-25: Released 1.0.0: SVN r3891427, committed by Nilo. The package that WordPress.org serves is identical to the git release.
- 2026-12-25: Added the banner and the two screenshots of the WordPress.org page. The Facebook button uses the current official blue; the other colors were checked and are right.
- 2026-12-25: Removed the bundled translations and measured the performance of 1.0.0: report in `docs/`.
- 2026-12-25: Prepared 1.0.0: version, readme, changelog and descriptions. Not released. Plugin Check is clean. Checked that WordPress.org serves the 0.1.1 package, identical to the git release.
- 2026-12-25: The networks of a block are a list to add, remove and sort, instead of toggles. The old toggles are ignored. Tested on WordPress 7.2 and 6.6. Details in `docs/HANDOFF.md`.
- 2026-12-25: Buttons can hide their text, and their colors can be the ones of each network or custom ones from the theme palette. Tested on WordPress 7.2 and 6.6. Fixed the JavaScript and CSS linter errors, and documented the experimental APIs to check with every WordPress version. Details in `docs/HANDOFF.md`.
- 2026-12-24: Reviewed the project status, no code changes. The WordPress.org API already announces 0.1.1; the package itself has not been checked. Brought this file up to date with the decisions on milestone 2.
- 2026-12-24: Milestone 1: each block shares the current page, or the post when it is inside a loop; networks defined once; code moved to a class; WordPress 6.6 required. The button colors stay as in 0.1.1. Details in `docs/HANDOFF.md`.
- 2026-12-24: Released 0.1.1: SVN r3890570, committed by Nilo. SVN `trunk/` and `tags/0.1.1` are identical to the git release. Added `BACKLOG.md` and `docs/HANDOFF.md`.
- 2026-12-24: Prepared 0.1.1. Tested on Playground with WordPress 7.2 in Chrome: insert, toggle a network, change the icon size, save, reload, and the front end with and without JavaScript. The translatable strings are the same as in 0.1.0.
- 2026-12-24: Added the block sources, `package.json`, its lock file and the design files from Nilo's original development folder. A development build from them, with the locked dependencies, is identical to the published `build/`.
- 2026-12-24: guppy/STATUS.md created. Imported 0.1.0 from the WordPress.org SVN, added the development setup and registered the project in Guppy. On a Playground site with WordPress 7.2 the plugin activates and the block renders on the server; the editor was not tested. The release archive was checked against SVN `trunk/`.
