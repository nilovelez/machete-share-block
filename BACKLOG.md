# Backlog

Pending work for Machete Social Share Block. The scope and the relationship with Machete are decided in [docs/HANDOFF.md](docs/HANDOFF.md#scope-and-relationship-with-machete).

## Phase 1: finish the plugin

Released as 1.0.0 on 2026-12-25. The goal is a finished, tested and polished block that stands on its own. Nilo decides which features go in.

To do:

- Change the default button padding (`buttonPadding`) from 8 to 12, so that the block's buttons are identical to Machete's: 40 px high, with 12 px on the sides. Decided by Nilo on 2026-12-26 after comparing both: Machete keeps its size, because far more sites have Machete than this plugin. A new default also changes the published blocks that don't store their own.
- Put X before Facebook in the default networks (`networks` in `src/block.json`, and `get_networks()`): X, Facebook, LinkedIn, WhatsApp, Pinterest, the order of Machete. Decided by Nilo on 2026-12-26: X is used much more than Facebook. It also reorders the published blocks that don't store their own list.
- More networks: Bluesky, Threads and Telegram have been suggested. Not now: Nilo will decide later which ones, if any. Each one needs a new icon, here and in Machete.

Later:

- Performance test comparing this block with other social sharing plugins, on the same site and with the same posts and networks. The method is in [docs/performance-1.0.0-2026-12-25.md](docs/performance-1.0.0-2026-12-25.md). Include Machete's buttons, and run it after Machete 5.5 is published (asked by Nilo on 2026-12-27): what each plugin adds in requests, weight raw and compressed, JavaScript, fonts, images and third-party calls. Compare only with plugins that do the same, with minimal setup and no API calls (the difference with large suites would be absurd): [Scriptless Social Sharing](https://wordpress.org/plugins/scriptless-social-sharing/) and [mowomo Social Share](https://wordpress.org/plugins/mowomo-redes-sociales/). The result is also content: a comparison table for social media or an article.

## Phase 2: Machete

All the work is in Machete, and its plan is in [its backlog](https://github.com/nilovelez/machete/blob/development/BACKLOG.md). The only change in this plugin is the button size in Phase 1. It can start: 1.1.0, whose look Machete copies, is published.
