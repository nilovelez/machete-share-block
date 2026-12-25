# Machete Social Share Block

This is the development repository of Machete Social Share Block, published at https://wordpress.org/plugins/machete-share-block/.

A WordPress block that lets visitors share your content on Facebook, X (Twitter), LinkedIn, WhatsApp and Pinterest. See [readme.txt](readme.txt) for the full documentation, FAQ and changelog.

## Requirements

- WordPress 6.6 or later
- PHP 7.4 or later

## Development

The block's source code is in `src/`. `build/` is generated from it and is what WordPress loads: never edit it by hand.

- `src/block.json`: metadata and attributes.
- `src/index.js` and `src/edit.js`: block registration and editor interface.
- `src/class-machete-share-block.php` and `src/render.php`: networks, what each block shares, and server-side output.
- `src/view.js`: frontend script.
- `src/style.scss` and `src/editor.scss`: styles, shared and editor only.

It needs Node.js and npm:

```sh
npm install
npm start        # development build, rebuilt on every change
npm run build    # production build
```

Run a test site with [WordPress Playground](https://wordpress.org/playground/) from the repository root:

```sh
npx @wp-playground/cli@latest server --blueprint ./blueprint.json --mount-dir . /wordpress/wp-content/plugins/machete-share-block
```

The site is at `http://127.0.0.1:9400/`. Log in with `admin` / `password`.

Check the WordPress Coding Standards:

```sh
composer install
composer lint       # PHP
npm run lint:js     # JavaScript
npm run lint:css    # CSS
```

Build the release zip from committed files. Development files are left out through the `export-ignore` rules in `.gitattributes`:

```sh
git archive --format=zip --prefix=machete-share-block/ -o machete-share-block-<version>.zip HEAD
```

## License

[GPLv2 or later](https://www.gnu.org/licenses/gpl-2.0.html)
