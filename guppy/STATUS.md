# Status

Version 0.1.0 is published on the WordPress.org plugin directory (SVN r3487284, `tags/0.1.0`): https://wordpress.org/plugins/machete-share-block/. Development has moved from SVN to this repository, which holds the published files, the block sources (`src/`), the WordPress.org icons and the development setup (Playground blueprint, Composer with WPCS 3).

**Status:** active. No milestone is defined yet for the next version.

Pending, found during the setup and not changed:

- The published `build/` is a development build (`npm start`: not minified, with source maps). A production build (`npm run build`) also compiles, but leaves out the source maps and `blocks-manifest.php`. Decide which one ships in the next version.
- `assets-src/banner-1544x500.png` is Machete's banner, kept as a reference for size and colors. The plugin has no banner of its own yet: don't copy it to `assets/`.
- The LinkedIn URL in `src/render.php` has a stray `%s` (`shareArticle?url=%s`). `view.js` replaces the link in the browser, so it only fails without JavaScript.
- `readme.txt` says "Tested up to: 6.9"; the current WordPress version is 7.2. Plugin Check reports it as an error.
- `composer lint`: 5 errors and 1 warning in `machete-share-block.php` and `src/render.php`.
- Plugin Check also gives prefix warnings for the `$machete_share_*` variables of `build/render.php`.

## Log

Newest entries first. One per work session, brief.

- 2026-12-24: Added the block sources, `package.json`, its lock file and the design files from Nilo's original development folder. A development build from them, with the locked dependencies, is identical to the published `build/`.
- 2026-12-24: guppy/STATUS.md created. Imported 0.1.0 from the WordPress.org SVN, added the development setup and registered the project in Guppy. On a Playground site with WordPress 7.2 the plugin activates and the block renders on the server; the editor was not tested. The release archive was checked against SVN `trunk/`.
