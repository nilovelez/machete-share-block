# Status

Version 0.1.0 is published on the WordPress.org plugin directory (SVN r3487284, `tags/0.1.0`): https://wordpress.org/plugins/machete-share-block/. Development has moved from SVN to this repository, which holds the published files, the block sources (`src/`), the WordPress.org icons and the development setup (Playground blueprint, Composer with WPCS 3).

**Status:** active. Version 0.1.1 is prepared in `main` and not released yet: LinkedIn link fixed for visitors without JavaScript, coding standards clean, production build, tested up to WordPress 7.2. Next: publish it to the WordPress.org SVN, when Nilo approves it.

Notes:

- `build/` ships the production build (`npm run build`). 0.1.0 shipped a development build.
- `assets-src/banner-1544x500.png` is Machete's banner, kept as a reference for size and colors. The plugin has no banner of its own yet: don't copy it to `assets/`.

Pending, not changed:

- Without JavaScript, an `&` in the post title is shared as `&#038;` (`src/render.php` encodes the title with its HTML entities). `view.js` hides it when JavaScript runs.
- Plugin Check gives prefix warnings for the `$machete_share_*` variables of `build/render.php`.

## Log

Newest entries first. One per work session, brief.

- 2026-12-24: Prepared 0.1.1. Tested on Playground with WordPress 7.2 in Chrome: insert, toggle a network, change the icon size, save, reload, and the front end with and without JavaScript. The translatable strings are the same as in 0.1.0.
- 2026-12-24: Added the block sources, `package.json`, its lock file and the design files from Nilo's original development folder. A development build from them, with the locked dependencies, is identical to the published `build/`.
- 2026-12-24: guppy/STATUS.md created. Imported 0.1.0 from the WordPress.org SVN, added the development setup and registered the project in Guppy. On a Playground site with WordPress 7.2 the plugin activates and the block renders on the server; the editor was not tested. The release archive was checked against SVN `trunk/`.
