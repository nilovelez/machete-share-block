# Performance report: version 1.0.0

- **Date:** 2026-12-25
- **Version:** 1.0.0, before its release. The package was built with `git archive` from commit `b02911c`.
- **Question:** what does the block add to a post, compared with the same post without it?

## Summary

With its five default networks, the block adds **one request and about 3 KB compressed** to the page. The Core Web Vitals that can be measured in a lab stay practically the same.

- No requests to third parties, no icon fonts and no images.
- Its only script (0.75 KB) is deferred: it doesn't block the page.
- Its styles are printed in the HTML, without a request of their own.
- In a post without the block, the plugin loads nothing.

## What is loaded

Measured in Chrome with a 1280 × 900 window. KB are 1,000 bytes.

| | Without the block | With the block | Difference |
|---|---|---|---|
| Requests | 11 | 12 | +1 |
| Total transferred, uncompressed | 587,147 B | 596,272 B | +9,125 B (1.6%) |
| HTML, uncompressed | 104,695 B | 112,816 B | +8,121 B |
| HTML, gzip | 18,699 B | 21,137 B | +2,438 B |
| JavaScript files | 4 | 5 | +1 |
| CSS files | 1 | 1 | 0 |
| DOM elements | 201 | 235 | +34 |

What the block adds:

| Resource | Uncompressed | Gzip | How it loads |
|---|---|---|---|
| Block HTML, icons included | 6,201 B | In the HTML | Part of the page |
| Block styles | 1,796 B | In the HTML | Inline `<style>` |
| `build/view.js` | 750 B | 388 B | One request, with `defer` |

The total compressed cost is 2,826 B: 2,438 B of HTML and 388 B of JavaScript.

## Lighthouse

Median of five runs per page, with the lowest and the highest value in parentheses.

### Mobile

| | Without the block | With the block |
|---|---|---|
| Performance score | 86 (69–87) | 86 (86–86) |
| Largest Contentful Paint (LCP) | 4,210 ms (4,059–4,213) | 4,211 ms (4,210–4,212) |
| Cumulative Layout Shift (CLS) | 0 | 0 |
| Total Blocking Time (TBT) | 0 ms (0–677) | 0 ms (0–0) |
| First Contentful Paint (FCP) | 1,360 ms (1,359–1,363) | 1,361 ms (1,360–1,362) |
| Speed Index | 1,427 ms (1,388–1,949) | 1,394 ms (1,374–1,456) |

### Desktop

| | Without the block | With the block |
|---|---|---|
| Performance score | 100 (100–100) | 99 (99–100) |
| Largest Contentful Paint (LCP) | 807 ms (326–809) | 846 ms (368–850) |
| Cumulative Layout Shift (CLS) | 0 | 0.0001 (0–0.0001) |
| Total Blocking Time (TBT) | 0 ms (0–0) | 0 ms (0–0) |
| First Contentful Paint (FCP) | 328 ms (326–453) | 329 ms (326–368) |
| Speed Index | 509 ms (503–602) | 521 ms (505–528) |

### How to read them

- The only visible difference is about 40 ms of LCP on desktop. It is smaller than the variation between runs of the same page, so it can't be attributed to the block with certainty.
- The high LCP on mobile is not caused by the block: it is the same in both posts. The test theme loads about 400 KB of fonts, most of the weight of the page.

## How it was measured

- **Site:** WordPress 7.2 with PHP 8.3 on Playground, on a Mac with an Apple M1. The default theme of the site, Ipsum. This was the only active plugin. No debug constants and no logged-in user, so there was no admin bar and scripts were minified.
- **Posts:** two published posts with the same title, date and text (nine paragraphs). The only difference is the block, with its default settings, after the first paragraph.
- **Resources:** Chrome through Playwright, recording every response until the network was idle. Gzip sizes were calculated from each response, because the test server doesn't compress.
- **Lighthouse:** 13.9.1 with Chrome 159, only the performance category, with its default mobile configuration and its desktop preset (simulated throttling). Five runs per page and device, one at a time and alternating the pages, after loading each page once.

## Limits

- **INP (Interaction to Next Paint), the third Core Web Vital, was not measured.** It needs real visits; TBT is its closest lab metric.
- The site was local and without compression. The values are useful to compare both posts, not as real loading times.
- Only one block theme was tested. In a classic theme, WordPress can load block styles in a different way.
- **No other plugin was measured.** To compare this one with other sharing plugins, measure them on the same site, with the same posts, networks and versions: the numbers in this report can't be compared with those taken elsewhere.
