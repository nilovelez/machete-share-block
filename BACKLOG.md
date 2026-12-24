# Backlog

Pending work for Machete Social Share Block, newest ideas last.

- **Improve the integration with Machete** (https://github.com/nilovelez/machete). The two plugins are going to overlap. To be planned with Nilo before starting; it involves both repositories:
  - Machete: add the social share block, the same one this plugin provides.
  - This plugin: check whether Machete is installed, and deactivate itself when Machete is active.
  - Both: share the same settings, so either plugin can be used on its own and a change made in one also applies to the other.
- Without JavaScript, an `&` in the post title is shared as `&#038;`: `src/render.php` encodes the title with its HTML entities. `view.js` replaces the links when JavaScript runs, so most visitors never see it.
- Plugin Check gives 41 prefix warnings for the `$machete_share_*` variables of `build/render.php`.
- Design the plugin's own banner. `assets-src/banner-1544x500.png` is Machete's, kept as a reference for size and colors: don't copy it to `assets/`.
- The readme describes two screenshots, but there are no screenshot images in `assets/`.
