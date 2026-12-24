# Backlog

Pending work for Machete Social Share Block. The scope and the relationship with Machete are decided in [docs/HANDOFF.md](docs/HANDOFF.md#scope-and-relationship-with-machete).

## Phase 1: finish the plugin

The goal is a finished, tested and polished block that stands on its own. Nilo decides which features go in.

Waiting for Nilo's decision:

- The plugin declares WordPress 6.4, but the block does not load in the editor before 6.6: its script needs `react-jsx-runtime`. 0.1.0 and 0.1.1 have the same problem. Raise "Requires at least" to 6.6.
- Accessibility: the accessible name ("Share on Facebook") does not contain the visible text ("Share this"). Fixing it affects the translated string "Share on %s".
- Accessibility: white on the Facebook blue (`#1877f2`) has a contrast of 4.23, under the 4.5 minimum. Facebook's current blue, `#0866ff`, gives 4.82.

Directory page:

- Design the plugin's own banner. `assets-src/banner-1544x500.png` is Machete's, kept as a reference for size and colors: don't copy it to `assets/`.
- Take the two screenshots that the readme describes: `assets/` has none.

## Phase 2: integration with Machete

To be discussed with Nilo before starting: there are parts of this plan he does not agree with.

It involves both repositories (https://github.com/nilovelez/machete). Release this plugin first: it has to know how to step aside before Machete registers the same block.

- This plugin: when Machete already provides the block, don't register it again, and say so on the Plugins screen.
- Machete: include the compiled block in its Social module, with the same name and attributes and Machete's text domain.
- Both: share the settings stored in the `machete_social_settings` option, used here as the initial values of new blocks. Machete calls `twitter` the network that the block calls `x`.
- Machete: apply the same rule about what is shared (the page, or the post inside a loop) to its own sharing buttons.
- Machete: cross-promotion. Tell users who only want the social share block that this independent plugin exists.
