
=== Machete Social Share Block ===

Contributors:      nilovelez
Tags:              block, social, share, sharing, social-media
Tested up to:      7.2
Requires PHP:      8.2
Stable tag:        1.2.0
License:           GPLv2 or later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html
A beautiful social share block that lets visitors share your content on Facebook, X (Twitter), LinkedIn, WhatsApp, and Pinterest.

== Description ==

Social Share Block adds a customizable row of social sharing buttons to any post, page, or site editor template. Each button links directly to the corresponding network's share dialog using the canonical URL of the current page.

**Features:**

* Choose the social networks and their order: Facebook, X (Twitter), LinkedIn, WhatsApp, and Pinterest.
* Show the buttons with icon and text, or only with the icon.
* Use the color of each network, or your own colors for the background and the text, from the palette of your theme.
* Inline SVG icons for crisp rendering at any size — no external icon fonts required.
* Adjustable icon size (16–64 px), button spacing (0–40 px), and button padding (0–40 px) via the block inspector.
* Automatic canonical URL detection: uses Yoast SEO or Rank Math canonical meta when available, falling back to the WordPress permalink.
* All share links open in a new window with `rel="nofollow noopener"` for security.
* Works everywhere: posts, pages, and Full Site Editor templates or template parts. Inside a list of posts, each block shares its own post.
* Live preview in the editor so you see exactly what visitors will see.

== Installation ==

1. Upload the plugin files to the `/wp-content/plugins/machete-share-block` directory, or install the plugin through the WordPress plugins screen directly.
2. Activate the plugin through the 'Plugins' screen in WordPress.
3. Insert the "Social Share Block" from the block inserter in the editor.

== Frequently Asked Questions ==

= How does the block determine the share URL? =

It first checks for a canonical URL set by Yoast SEO or Rank Math. If neither is available it falls back to the standard WordPress permalink of the current post or page.

= What does the block share in a list of posts? =

Inside a Query Loop, each block shares the post it belongs to. Anywhere else, such as the header or the footer, the block shares the page the visitor is on.

= Can I use my own colors? =

Yes. In the block settings, set "Button colors" to "Custom". The block starts with the colors your theme uses for its buttons, and you can change the background and the text.

= Can I use this in the Site Editor? =

Yes. The block works in posts, pages, and any Full Site Editor template or template part.

= Does it load external scripts or stylesheets? =

No. All icons are inline SVGs and all styles are bundled with the block. There are no third-party requests.

== Screenshots ==

1. The block in the editor with the inspector panel open showing the list of networks and the appearance controls.
2. The block rendered on the front end with the five networks.

== Changelog ==

= 1.2.0 =
* New: choose when to show the text of the buttons: always, only on desktop, or never. By default, mobile screens now show only the icons, so that the buttons fit in one row.
* Changed: the buttons are larger by default, 40px high, so they are easier to tap. Blocks with their own button padding don't change.
* Changed: X is now the first network by default, before Facebook. Blocks with their own list of networks don't change.
* Changed: lighter HTML. The share links no longer use "noreferrer", the same as the links WordPress adds since version 7.1.
* Fixed: the X and Facebook icons were slightly smaller than the others.

= 1.1.0 =
* Changed: the buttons use the system font, and theme styles such as underlined links or uppercase text no longer affect them, so they look the same across themes.
* Changed: the text of the buttons is 16px by default. You can still choose another size in the block settings.
* Accessibility: when you navigate with the keyboard, the selected button is now clearly highlighted. Before, the highlight could not be seen on white backgrounds.
* Requires PHP 8.2 or later.

= 1.0.0 =
* New: choose the networks of each block and sort them in a list. If you had turned off a network in a block, all five are shown again after updating: edit the block to remove it.
* New: option to show only the icons, without text.
* New: custom colors for the buttons, from the palette of your theme.
* Fixed: inside a list of posts, each block shares its own post, and blocks in the header or the footer share the current page.
* Fixed: titles with special characters are shared correctly.
* Changed: the Facebook button uses the current official blue.
* Requires WordPress 6.6 or later.

= 0.1.1 =
* Fixed the LinkedIn share link for visitors without JavaScript.
* The block scripts and styles are now minified.
* Tested up to WordPress 7.2.

= 0.1.0 =
* Initial release.

== Upgrade Notice ==

= 1.2.0 =
Your existing blocks change: on mobile, only the icons are shown (you can change it in the block), and by default the buttons are larger and X goes first.

= 1.1.0 =
The buttons of your existing blocks change to the system font, at 16px if you had not chosen a size. Requires PHP 8.2.

= 1.0.0 =
If you had turned off a network in a block, all five are shown again: edit the block to remove it. Requires WordPress 6.6.
