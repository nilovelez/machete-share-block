# Backlog

Pending work for Machete Social Share Block. The scope and the relationship with Machete are decided in [docs/HANDOFF.md](docs/HANDOFF.md#scope-and-relationship-with-machete).

## Phase 1: finish the plugin

Released as 1.0.0 on 2026-12-25. The goal is a finished, tested and polished block that stands on its own. Nilo decides which features go in.

To do:

- More networks: Bluesky, Threads and Telegram have been suggested. Not now: Nilo will decide later which ones, if any. Each one needs a new icon, here and in Machete.

## Version 1.1.0: buttons that look the same on every theme

Agreed with Nilo on 2026-12-26. Mockup first, and wait for his approval.

- System font instead of the theme's, with the same list of fonts as Machete.
- Protect the buttons from the theme's styles: underline, shadows, borders, line height, weight, style, case and letter spacing. Custom colors keep working.
- 16px by default instead of the theme's "medium" size. The size can still be changed to one of the theme's or a custom one.
- Raise the minimum PHP version from 7.4 to 8.2, the same as Machete. The code doesn't need it: it is a maintenance decision. Change it in the header of `machete-share-block.php` and in `README.md`, and add `Requires PHP: 8.2` to `readme.txt`, which doesn't have it.
- Test on themes with unusual fonts, blocks saved before the change, the editor and the front end, and WordPress 6.6 with PHP 8.2 and 7.2.
- Say in the changelog that existing blocks change their font, and their size if nobody had chosen one.

Later:

- Performance test comparing this block with other social sharing plugins, on the same site and with the same posts and networks. The method is in [docs/performance-1.0.0-2026-12-25.md](docs/performance-1.0.0-2026-12-25.md).

## Phase 2: Machete

All the work is in Machete, and its plan is in [its backlog](https://github.com/nilovelez/machete/blob/development/BACKLOG.md). Nothing to do in this plugin. It starts when the look of 1.1.0 is final.
