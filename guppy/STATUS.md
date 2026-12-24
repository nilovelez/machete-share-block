# Status

Version 0.1.0 is published on the WordPress.org plugin directory (SVN r3487284, `tags/0.1.0`): https://wordpress.org/plugins/machete-share-block/. Development has moved from SVN to this repository, which holds the published files, the WordPress.org icons and the development setup (Playground blueprint, Composer with WPCS 3).

**Status:** active. No milestone is defined yet for the next version.

Pending, found during the setup and not changed:

- The block sources (`src/`) were never in SVN: only `build/` is here. The JavaScript and SCSS sources are embedded in full in the source maps of `build/`; `block.json` and `render.php` are in `build/` as they are. There is no `package.json`.
- The LinkedIn URL in `build/render.php` has a stray `%s` (`shareArticle?url=%s`). `view.js` replaces the link in the browser, so it only fails without JavaScript.
- `readme.txt` says "Tested up to: 6.9"; the current WordPress version is 7.2. Plugin Check reports it as an error.
- `composer lint`: 5 errors and 1 warning in `machete-share-block.php` and `build/render.php`.
- Plugin Check also gives prefix warnings for the `$machete_share_*` variables of `build/render.php`.

## Log

Newest entries first. One per work session, brief.

- 2026-12-24: guppy/STATUS.md created. Imported 0.1.0 from the WordPress.org SVN, added the development setup and registered the project in Guppy. On a Playground site with WordPress 7.2 the plugin activates and the block renders on the server; the editor was not tested. The release archive was checked against SVN `trunk/`.
