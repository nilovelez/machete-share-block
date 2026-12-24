# Handoff

What a new session needs to know to continue: how the project is set up, what has been done and why. Pending work is in [BACKLOG.md](../BACKLOG.md); the current status and the session log are in [guppy/STATUS.md](../guppy/STATUS.md).

## Scope and relationship with Machete

Decided by Nilo on 2026-12-24:

- This repository is where the social share block is developed. Machete will include the block, compiled, in its Social module. The model is Gutenberg and WordPress: an optional plugin where the feature is developed.
- This plugin is a small satellite of Machete, for people who only want the share block. It has the block and nothing else: no settings page, automatic insertion or shortcode. Those stay in Machete, the mature plugin with all the options.
- Both plugins register the same block name and attributes, so blocks already inserted in posts keep working when a site changes from one plugin to the other.
- When Machete provides the block, this plugin steps aside (it does not register it) instead of deactivating itself. If it deactivated itself, blocks would disappear on sites with an old Machete or with its Social module turned off, and it would not come back when Machete is removed.
- Order: finish this plugin first, then the integration.

## How the project works

- The plugin registers one dynamic block, `machete/machete-share-block`, from `build/`. The source is in `src/`; never edit `build/` by hand.
- `src/render.php` prints the share links on the server, with the post's permalink and title. `src/view.js` then rebuilds them in the browser from the page's canonical URL (`link[rel="canonical"]`, then `og:url`, then the current address), which is how Yoast SEO and Rank Math canonical URLs are used. A change to a share URL has to be made in both files.
- The networks, their icons and their labels are also duplicated, in `src/render.php` and `src/edit.js`.
- `build/` is committed. Run `npm run build` before committing a change in `src/`: `npm start` leaves a development build.
- The release zip is built with `git archive`; `.gitattributes` keeps the development files out. `src/` is not in the zip: it is public in this repository.
- The version is in `machete-share-block.php`, `readme.txt` (`Stable tag`), `src/block.json`, `package.json` and `package-lock.json`.

## History

### 2026-12-24: from SVN to Git

- 0.1.0 had been developed on a laptop without Git and published straight to the WordPress.org SVN. The first commit is the content of SVN `trunk/` plus the icons.
- The sources were later recovered from that laptop's folder. A development build from them is identical to the published `build/`, which confirms they are the 0.1.0 sources.
- An empty `src/save.js` that nothing imported was left out.

### 2026-12-24: 0.1.1 released

- Removed a stray `%s` from the LinkedIn URL in `src/render.php`. It only affected visitors without JavaScript.
- Coding standards fixes, "Tested up to" 7.2 and a production build (`index.js` goes from 23.7 KB to 6.7 KB). The production build does not generate `blocks-manifest.php`, which the plugin never used.
- Tested on Playground with WordPress 7.2 in Chrome: insert, toggle a network, change the icon size, save, reload, and the front end with and without JavaScript. The translatable strings are the same as in 0.1.0.
- Published in SVN r3890570. Claude's session could not commit to SVN (the password is in the macOS keychain, which the session could not open), so Nilo ran the commit in a terminal. The SVN working copy is at `~/repos-svn/machete-share-block`.
