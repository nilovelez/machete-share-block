# Backlog

Pending work for Machete Social Share Block. The scope and the relationship with Machete are decided in [docs/HANDOFF.md](docs/HANDOFF.md#scope-and-relationship-with-machete).

## Phase 1: finish the plugin

Released as 1.0.0 on 2026-12-25. The goal is a finished, tested and polished block that stands on its own. Nilo decides which features go in.

To do:

- More networks: Bluesky, Threads and Telegram have been suggested. Not now: Nilo will decide later which ones, if any. Each one needs a new icon, here and in Machete.

For the next version, whatever it is (not worth a release of its own):

- Raise the minimum PHP version from 7.4 to 8.2, the same as Machete. The code doesn't need it: it is a maintenance decision.
  - Change it in the header of `machete-share-block.php` and in `README.md`, add `Requires PHP: 8.2` to `readme.txt`, which doesn't have it, and mention it in the changelog.
  - Test with WordPress 6.6 and PHP 8.2, the new minimum combination.

Later:

- Performance test comparing this block with other social sharing plugins, on the same site and with the same posts and networks. The method is in [docs/performance-1.0.0-2026-12-25.md](docs/performance-1.0.0-2026-12-25.md).

## Phase 2: integration with Machete

To be discussed with Nilo before starting: there are parts of this plan he does not agree with.

It involves both repositories (https://github.com/nilovelez/machete). Release this plugin first: it has to know how to step aside before Machete registers the same block.

- This plugin: when Machete already provides the block, don't register it again, and say so on the Plugins screen.
- Machete: include the compiled block in its Social module, with the same name and attributes and Machete's text domain.
- Both: share the settings stored in the `machete_social_settings` option, used here as the initial values of new blocks. Machete calls `twitter` the network that the block calls `x`.
- Machete: apply the same rule about what is shared (the page, or the post inside a loop) to its own sharing buttons.
- Machete: cross-promotion. Tell users who only want the social share block that this independent plugin exists.
