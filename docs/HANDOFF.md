# Handoff

What a new session needs to know to continue: how the project is set up, what has been done and why. Pending work is in [BACKLOG.md](../BACKLOG.md); the current status and the session log are in [guppy/STATUS.md](../guppy/STATUS.md).

## Start here

State at the end of the session of 2026-12-27:

- 1.2.0 is published on WordPress.org (SVN r3895079, git tag `v1.2.0`).
- Work happens in `development`; `main` has the released version.
- Nothing pending here. Next are the changes in Machete, in its own backlog. See `BACKLOG.md`.

## Scope and relationship with Machete

Decided by Nilo on 2026-12-26. It replaces the plan of 2026-12-24, in which Machete was going to include the block:

- The two plugins are independent and can both be active. Machete's Social module adds simple buttons automatically (before or after the content, floating bar on mobile, shortcode). This plugin is the advanced option: a block placed by hand, with its own settings.
- Neither plugin turns the other off, they share no settings, and Machete does not include the block. Machete will recommend this plugin in its modules panel.
- This plugin has the block and nothing else: no settings page, automatic insertion or shortcode. Those stay in Machete.
- The buttons of both have to look the same, because a site can have both. The block is the model that Machete copies.

## How the project works

- The plugin registers one dynamic block, `machete/machete-share-block`, from `build/`. The source is in `src/`; never edit `build/` by hand.
- `src/class-machete-share-block.php` has the logic: the networks, what each block shares, and the HTML. `src/render.php` only calls it.
- **What a block shares.** Inside a post loop, the post of that iteration. Anywhere else (header, footer, content of a page...), the page the visitor is on, even if it is an archive with many posts. Nilo's requirement: a block in the header of a template always shares the current page.
  - It can't be decided from the current post or the block context: on an archive, WordPress sets the global post to the first one of the list before printing the header. The class remembers the last query that set up a post (`the_post` action) and checks its `in_the_loop`.
  - Without a page being displayed (REST API, cron), it shares the post.
- Links that share the page carry the URL template in `data-share-url`, and `src/view.js` rebuilds them with the canonical URL of the page (`link[rel="canonical"]`, then `og:url`, then the current address), which is how Yoast SEO and Rank Math canonical URLs are used. Links to a post of a loop don't have it and stay as the server printed them.
- The networks are defined only in PHP (`get_networks()`). The editor gets them from an inline script, `window.macheteShareBlock`. To add one: `get_networks()` and its color in `src/style.scss`. It then shows up in "Add network", never by itself in existing blocks. To remove one, see "Choosing the networks, as built".
- **Button colors are the official ones of each network** (Nilo's requirement), and only Nilo decides to change them. All five were checked by 2026-12-25 against the files of each brand:
  - Facebook `#0866ff` and WhatsApp `#25d366`: downloads of Meta's Brand Resource Center (https://www.meta.com/brand/resources/facebook/logo/ and https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/). Facebook was `#1877f2` until 0.1.1.
  - LinkedIn `#0a66c2`: the logo in https://brand.linkedin.com/in-logo.
  - Pinterest `#e60023`: the red logo in https://business.pinterest.com/en-gb/brand-guidelines/, a JPG that measures `#e60024`.
  - X, black: the icon of x.com. Its brand page could not be opened.
- The accessible name of the buttons ("Share on Facebook") is different from their visible text ("Share this") on purpose. Decided by Nilo: don't change it.
- `build/` is committed. Run `npm run build` before committing a change in `src/`: `npm start` leaves a development build.
- The release zip is built with `git archive`; `.gitattributes` keeps the development files out. `src/` is not in the zip: it is public in this repository.
- The version is in `machete-share-block.php`, `readme.txt` (`Stable tag`), `src/block.json`, `package.json` and `package-lock.json`.

### The buttons look the same on every theme

Decided by Nilo on 2026-12-26, for 1.1.0. The buttons use the system font, as in Machete, so that they look like buttons (and like Machete's) even if the theme has an unusual font.

- `src/style.scss` sets every text property that a theme could change: font, weight, style, case, spacing, underline, shadows and borders. When a theme still changes something, add it there.
- The network colors and the focus outline have longer selectors than the rest: Twenty Twenty-One changes the background of focused links with a very specific one.
- The keyboard focus is a light ring and a dark one, 2px each, with the values of the [technique C40](https://www.w3.org/WAI/WCAG22/Techniques/css/C40) of the W3C, which is made for backgrounds that are not known. The default WordPress themes use a single 2px ring with a color of the theme, but the block doesn't know which one contrasts. It was white until 1.0.0, so it could not be seen on white.
- The buttons are 40px high by default (`buttonPadding` 12), the size of Machete's. Decided by Nilo on 2026-12-26, for 1.2.0: far more sites have Machete than this plugin. The drawings of the X and Facebook icons have a margin inside their box, so their `viewBox` is smaller than 24 × 24: it makes them as wide as the others.
- The text is 16px by default. It is in a `:where()`, without specificity, so that the size of the block or of the site's styles replaces it. `fontSize` has no default in `block.json`.

### Live preview on WordPress.org

`assets/blueprints/blueprint.json` is the blueprint of the preview button of the plugin's page. It goes to the SVN `assets/` folder like the images, so changing it doesn't need a new version. It installs the published plugin and opens the editor on a post with the block selected, so that people see its settings right away (Nilo's requirement).

- The post has a fixed ID (`import_id`), the one in `landingPage`.
- A small must-use plugin, only in the preview, selects the block. It waits until the block is drawn: a selection made earlier is lost while the editor loads.
- Public since 2026-12-25 (blueprint in SVN r3891528). It is turned on and off in the Advanced View of the plugin's page; when it is off, only committers see it, as "Test Preview".
- To test a change: `https://playground.wordpress.net/#` followed by the URL-encoded JSON.

### Check with every new WordPress version: experimental APIs

`src/edit.js` uses three experimental APIs of the block editor. WordPress can change or remove them in any version, so each new one has to be checked before raising "Tested up to". Nilo decided on 2026-12-25 to keep them.

| API | Package | Used for |
|---|---|---|
| `__experimentalUseMultipleOriginColorsAndGradients` | `@wordpress/block-editor` | The palettes the theme allows, with their names |
| `__experimentalToggleGroupControl` | `@wordpress/components` | The "Show text" and "Button colors" controls |
| `__experimentalToggleGroupControlOption` | `@wordpress/components` | Each option of those controls |

Last checked: WordPress 7.2 (and 6.6, the minimum), on 2026-12-27.

How to check: open the editor on the new version, select the block, switch between the options of "Show text" and of "Button colors", open both palettes, and look for errors and deprecation notices in the browser console.

- **If they become stable:** change the code to the stable names. If those don't exist in the minimum WordPress version of the plugin, either raise it or keep the experimental name as a fallback.
- **If they are removed:** rewrite the controls. The stable options today are `useSettings` for the palettes (the groups and their names would be ours) and `RadioControl` for the choice of colors (it looks different).

If one of them disappears, the block fails in the editor. The front end is not affected: PHP prints the buttons.

### Performance

Reports go in `docs/`, one per measurement, with the version and the date in the name. The first one is [performance-1.0.0-2026-12-25.md](performance-1.0.0-2026-12-25.md): the block adds one request and about 3 KB compressed to a post.

### Banner

- `assets/banner-*.png` come from `assets-src/banner.html`, rendered with `assets-src/render-banner.mjs`. Nilo chose it on 2026-12-25.
- The tone is the one of Machete: direct and cheeky, not corporate. The share symbol is a huge texture and not a logo, because WordPress.org shows the banner next to the icon, which is the same symbol.
- "3 KB" comes from the performance report: check it if the block grows.
- `assets-src/banner-ideas/` has other versions that Nilo liked and wants to reuse.

### Translations

The plugin has no `languages/` folder and no code to load translations: WordPress.org delivers them.

## Milestone 2: features for 1.0

Decided by Nilo on 2026-12-24:

- **Look of the buttons: in.** Icon and text, or only the icon. In the same place, the colors: the official one of each network, or one chosen for all the buttons.
  - The color control has to be the editor's own, obeying the theme's `theme.json`: only the theme's colors when the palette is closed, and the free color picker when it is allowed.
  - Nilo's idea for storing it: one attribute that takes a hexadecimal color or the name of a palette color, such as `primary`.
- **Choosing the networks: in.** Instead of a toggle for each one, an interface to add, remove and sort them, saved as an ordered array.
- **More networks: not now**, in the backlog.
- **Email and copy link buttons: rejected.**

Order: first the look and colors, then the networks. Both are done.

### Look and colors, as built

Approved by Nilo on 2026-12-25. Everything is in the Appearance panel:

- "Show text": "Always", "Desktop" (the default since 1.2.0) or "Never". Two attributes store it: `showLabels` (true by default) and `showLabelsOnMobile` (false by default), so blocks saved before 1.2.0 need no migration. With "Never" the label is not printed; with "Desktop" it is hidden with CSS below 600px, the width at which the Navigation block shows its mobile menu (chosen by Nilo). The links always keep their accessible name.
- "Button colors": "Network colors" or "Custom". Only "Custom" shows the two colors, "Background" (`buttonColor`) and "Text and icon" (`buttonTextColor`). The second one keeps its name when the text is hidden: the color applies to the text too if it is shown later.
- There is no attribute for the mode: **without any color stored, the block uses the network colors; with either of them, the colors are custom**. Choosing "Custom" stores both initial colors, and "Network colors" deletes them. That is why the palettes have no "Clear" button.
- The initial colors are those of the Button block in the active theme (`get_initial_colors()`): the styles of `core/button`, then the ones of the `button` element, for which WordPress has its own default. Black and white if one of them can't be used. They are not fixed names because each theme uses different ones (`contrast` and `base` in Twenty Twenty-Five, `primary` and `background` in Twenty Twenty-Two).
- A color is stored as the name of a palette color or as a hexadecimal color. The name is printed as a CSS variable whose fallback is the initial color, for when the theme changes and does not have it.
- The native Social Icons block was the reference. It has no choice between network and custom colors: it always shows both colors, empty by default.
- The icons stay as the inline SVG of the plugin. WordPress has its own in `block_core_social_link_get_icon()`, identical in 6.6 and 7.2, but they are drawn smaller and would change published blocks. Nilo decided not to use them for now.

### Choosing the networks, as built

Approved by Nilo on 2026-12-25.

- The "Social Networks" panel has the list of networks of the block, with buttons to move each one up or down and to remove it, and "Add network" with the missing ones. There is no drag and drop: WordPress has no sortable list component, and the buttons are needed for the keyboard anyway.
- `networks` is an array of network keys, in order. Its default, in `src/block.json`, is the five original networks, with X first since 1.2.0 as in Machete, and WordPress doesn't store an attribute that is equal to its default: **a block without a list shows the default networks**.
- The last network can't be removed, so an empty list never has a meaning of its own: a list without any network the plugin knows is the same as no list.
- **The default networks can lose one, but never get a new one.** Adding one would put a button nobody asked for in published blocks. To give new blocks other networks (for example, the ones chosen in Machete), store the list when the block is inserted.
- **When a network closes or stops offering share links**, remove it from `get_networks()`, from the default in `src/block.json` and from `src/style.scss`, and release a version. Networks the plugin doesn't know are ignored, so the button disappears from every block, with or without a list of its own, without editing any page.
- The old toggles (`"pinterest":false`) are ignored, with no compatibility code, because the plugin has very few installs. Blocks that had a network turned off show the five again after the update.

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

### 2026-12-24: milestone 1 of the next version

- Reproduced on the published 0.1.1: with JavaScript, every block in a loop shared the list; without it, a block in the header or footer of an archive shared the first post. Fixed with the rule described above.
- Titles are shared as plain text (`&` and not `&#038;` or `&amp;`).
- The WhatsApp and Facebook button colors were changed without Nilo's approval and restored: they are the same as in 0.1.1.
- Moved the code of `render.php` to a class, which also removes the Plugin Check prefix warnings.
- Tested on Playground: header, footer, inherited and custom query loops, post content inside a loop, home, category (page 1 and 2), search, single post and page, with and without JavaScript, and the REST API. Twenty Twenty-One and the default block theme on WordPress 7.2, and block templates on WordPress 6.4 with PHP 7.4. A theme that leaves a loop unfinished is covered too.
- Minimum WordPress version raised from 6.4 to 6.6. The editor script needs `react-jsx-runtime`, which WordPress includes since 6.6: before that the block does not load in the editor, 0.1.0 and 0.1.1 included.

### 2026-12-25: look and colors of the buttons

- Built as described in "Milestone 2".
- Tested on Playground in Chrome, on WordPress 7.2 with PHP 8.3 and WordPress 6.6 with PHP 7.4: blocks saved before the change, both color modes, open and closed palettes, custom hexadecimal colors, only one color stored, a palette color that the theme doesn't have, invalid values, the contrast warning, with and without text, save and reload.

### 2026-12-25: choosing and sorting the networks

- Built as described in "Milestone 2". The notice "Enable at least one social network in the block settings." was removed with Nilo's approval: it could no longer be seen.
- Tested on Playground in Chrome, on WordPress 7.2 with PHP 8.3 and WordPress 6.6 with PHP 7.4: add, remove and sort with the mouse and the keyboard, where the focus goes, save and reload, blocks with the old toggles, and lists that are empty, repeated, not valid or with unknown networks.

### 2026-12-25: 1.0.0 released

- Before the release: PHP, JavaScript and CSS linters clean, `build/` identical to a new build, and Plugin Check on the release package without errors.
- Published in SVN r3891427, committed by Nilo in a terminal, with the banner and the screenshots. `languages/` is no longer in the package.
- Checked afterwards: the WordPress.org API announces 1.0.0, the package it serves is identical to the one built from `v1.0.0`, and the images load.

### 2026-12-26: 1.1.0 prepared

- Built as described in "The buttons look the same on every theme". The minimum PHP version is now 8.2, the same as Machete: a maintenance decision, the code doesn't need it.
- Tested in Chrome on WordPress 7.2 with PHP 8.3 and WordPress 6.6 with PHP 8.2, with Twenty Twenty-Four, Twenty Twenty-One, Twenty Nineteen and Twenty Seventeen, and with styles written to break the buttons: same size and look in all of them, also with the mouse over and with the keyboard focus. Sizes from the theme, custom and from the site's styles, custom colors, and changing the size in the editor work.
- The translatable strings are the same as in 1.0.0.

### 2026-12-26: 1.1.0 released

- Published in SVN r3894017, committed by Nilo in a terminal, with new screenshots. The package that WordPress.org serves is identical to the one built from `v1.1.0`, and Plugin Check has no errors.

### 2026-12-27: 1.2.0 prepared

- Buttons 40px high, X first, "Show text" with three options, X and Facebook icons as wide as the others, and three things less in the HTML, as Machete 5.5 does: `noreferrer`, `data-network` and the `xmlns` of the icons. WordPress stopped adding `noreferrer` to the links that open in a new tab in 7.1 (checked in its code: 7.0 has it).
- WordPress doesn't store the attributes equal to their default, so the new defaults also change the published blocks that had not changed them. Nilo knows and accepts it.
- Tested in Chrome on WordPress 7.2 with PHP 8.3 and WordPress 6.6 with PHP 8.2, with Machete 5.5 (unreleased) active: blocks with and without their own settings, widths from 360 to 1300px, the editor and its mobile preview with the mouse and the keyboard, links with and without JavaScript and in loops. With the five networks, the buttons had the same size, colors, icons and order as Machete's; the later changes of the icons are noted in its backlog.
- Six new strings; none of 1.1.0 changed or removed.

### 2026-12-27: 1.2.0 released

- Published in SVN r3895079, committed by Nilo in a terminal, with new screenshots. The package that WordPress.org serves is identical to the one built from `v1.2.0`, and Plugin Check has no errors.
