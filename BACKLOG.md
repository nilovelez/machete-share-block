# Backlog

Pending work for Machete Social Share Block. The scope and the relationship with Machete are decided in [docs/HANDOFF.md](docs/HANDOFF.md#scope-and-relationship-with-machete).

## Phase 1: finish the plugin

The goal is a finished, tested and polished block that stands on its own. Nilo decides which features go in.

Problems found reading the code, not yet reproduced unless stated:

- In a Query Loop, `src/view.js` replaces the links of every block with the URL of the page, so each post would share the list and not itself.
- Without JavaScript, an `&` in the post title is shared as `&#038;`: `src/render.php` encodes the title with its HTML entities. Reproduced on Playground.
- Accessibility: the accessible name ("Share on Facebook") does not contain the visible text ("Share this"), and white text on the WhatsApp green has little contrast.
- The networks, their icons and their labels are duplicated in `src/render.php` and `src/edit.js`, and the share URLs in `src/render.php` and `src/view.js`.
- Plugin Check gives 41 prefix warnings for the `$machete_share_*` variables of `build/render.php`.

Directory page:

- Design the plugin's own banner. `assets-src/banner-1544x500.png` is Machete's, kept as a reference for size and colors: don't copy it to `assets/`.
- Take the two screenshots that the readme describes: `assets/` has none.

## Phase 2: integration with Machete

It involves both repositories (https://github.com/nilovelez/machete). Release this plugin first: it has to know how to step aside before Machete registers the same block.

- This plugin: when Machete already provides the block, don't register it again, and say so on the Plugins screen.
- Machete: include the compiled block in its Social module, with the same name and attributes and Machete's text domain.
- Both: share the settings stored in the `machete_social_settings` option, used here as the initial values of new blocks. Machete calls `twitter` the network that the block calls `x`.
- Machete: cross-promotion. Tell users who only want the social share block that this independent plugin exists.
