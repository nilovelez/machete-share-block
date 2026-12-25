/**
 * Renders banner.html into the two banner sizes of WordPress.org, in ../assets/.
 *
 * It uses the installed Google Chrome through playwright-core, installed
 * globally: run "npm link playwright-core" first, then "node render-banner.mjs".
 * The page loads the Montserrat font from Google Fonts.
 */
import { chromium } from 'playwright-core';

const banner = new URL( 'banner.html', import.meta.url );
const assets = new URL( '../assets/', import.meta.url );

const sizes = [
	{ name: 'banner-1544x500.png', scale: 1 },
	{ name: 'banner-772x250.png', scale: 0.5 },
];

const browser = await chromium.launch( { channel: 'chrome' } );

for ( const { name, scale } of sizes ) {
	const page = await browser.newPage( {
		viewport: { width: 1544, height: 500 },
		deviceScaleFactor: scale,
	} );
	await page.goto( banner.href, { waitUntil: 'networkidle' } );
	await page.evaluate( () => document.fonts.ready );
	await page.screenshot( { path: new URL( name, assets ).pathname } );
	await page.close();
}

await browser.close();
