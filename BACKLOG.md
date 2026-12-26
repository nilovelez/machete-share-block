# Backlog

Pending work for Machete Social Share Block. The scope and the relationship with Machete are decided in [docs/HANDOFF.md](docs/HANDOFF.md#scope-and-relationship-with-machete).

## Phase 1: finish the plugin

Released as 1.0.0 on 2026-12-25. The goal is a finished, tested and polished block that stands on its own. Nilo decides which features go in.

To do:

- More networks: Bluesky, Threads and Telegram have been suggested. Not now: Nilo will decide later which ones, if any. Each one needs a new icon, here and in Machete.

Later:

- Performance test comparing this block with other social sharing plugins, on the same site and with the same posts and networks. The method is in [docs/performance-1.0.0-2026-12-25.md](docs/performance-1.0.0-2026-12-25.md).

## To release 1.1.0

It is ready in `development`: version, readme, changelog and tests. Not tagged or uploaded.

- Nilo's review and approval.
- Take the WordPress.org screenshots again: the buttons have another font.
- Merge into `main`, git tag `v1.1.0`, SVN `trunk/`, `tags/1.1.0` and `assets/`, and check the published package.

## Phase 2: Machete

All the work is in Machete, and its plan is in [its backlog](https://github.com/nilovelez/machete/blob/development/BACKLOG.md). Nothing to do in this plugin. It starts when the look of 1.1.0 is final.
