# Performance report: Machete and two similar sharing plugins

- **Date:** 2026-12-27
- **Versions:** Machete 5.5 (unreleased, `git archive` of the `development` branch), [Scriptless Social Sharing](https://wordpress.org/plugins/scriptless-social-sharing/) 4.0.0 and [mowomo Social Share](https://wordpress.org/plugins/mowomo-redes-sociales/) 2.0.8.
- **Question:** what does each one add to a post, compared with the same post without it?

The block of this repository was not measured here: see [performance-1.0.0-2026-12-25.md](performance-1.0.0-2026-12-25.md), whose numbers can't be compared with these.

## Summary

- **Machete and Scriptless are tied compressed:** about 2.9 KB and one request (the stylesheet), no JavaScript, fonts or images. The 4 bytes between them are less than the difference between two runs of the same plugin. Uncompressed, Machete is 20% smaller.
- **mowomo's buttons don't work on a theme that doesn't load jQuery,** such as the default block theme: clicking does nothing and the console says `jQuery is not defined`. The plugin needs jQuery but doesn't enqueue it. Where a theme does load it, they work.
- **mowomo's buttons can't be reached with the keyboard:** they are links without `href`.
- **mowomo also loads on pages without buttons** (its stylesheet and its script); the other two load nothing there.

## What each one adds to a post

Bytes; KB are 1,000 bytes. Difference with the same post without any sharing plugin.

| | Machete | Scriptless | mowomo |
|---|---|---|---|
| Requests | +1 | +1 | +1 |
| Uncompressed | 7,594 B | 9,440 B | 9,483 B |
| Gzip | 2,924 B | 2,920 B | 3,370 B |
| JavaScript files | 0 | 0 | 0 (inline script) |
| CSS files | 1 | 1 | 1 |
| Fonts and images | 0 | 0 | 0 (icon font inside the CSS) |
| Third-party requests | 0 | 0 | 0 |
| Works without jQuery | Yes | Yes | **No** |
| Buttons reachable with the keyboard | 5 of 5 | 5 of 5 | **0 of 5** |

The only third-party request of the page, a Gravatar image of the theme, is there with and without the plugins.

### The cost of jQuery

mowomo needs it. When nothing else on the site loads it, making the buttons work means adding:

| File | Uncompressed | Gzip |
|---|---|---|
| `jquery.min.js` 3.7.1 | 87,553 B | 30,419 B |
| `jquery-migrate.min.js` | 19,346 B | 6,516 B |

With both, mowomo's total would be 116,382 B (40,305 B gzip), about 13 times the other two compressed. On a site that already loads jQuery for something else, it costs nothing extra.

## How it was measured

- **Site:** WordPress 7.2 with PHP 8.3 on Playground, with its default block theme. Each request had one sharing plugin active, or none.
- **Post:** nine paragraphs and a featured image (without one, Scriptless doesn't print the Pinterest button).
- **Settings:** the same five networks (X, Facebook, LinkedIn, WhatsApp, Pinterest), buttons after the content. Machete: only the Social module, with its default positions and the heading "Share this post". Scriptless: its defaults, with email off and WhatsApp on. mowomo: its defaults, after the content.
- **Resources:** Chrome through Playwright at 1280 × 900, logged out, recording every response until the network was idle. Gzip sizes were calculated from each response.
- **With jQuery:** the whole measurement was repeated with jQuery enqueued on every page, to see the buttons working.

## Limits

- One block theme, one post and one screen size for the weights. All five buttons show on a phone in the three plugins.
- Lighthouse was not run: differences of one kilobyte are far below its variation between runs.
- What each network shows after the click was not compared.
