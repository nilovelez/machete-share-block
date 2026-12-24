/**
 * Frontend view script for Social Share Block.
 *
 * Updates the links that share the current page with its canonical URL and title
 * (Yoast / RankMath / generic), or window.location.href. Links to a post of a
 * loop have no data-share-url and stay as the server printed them.
 */

( function () {
	'use strict';

	function getCanonicalUrl() {
		const link = document.querySelector( 'link[rel="canonical"]' );
		if ( link && link.href ) {
			return link.href;
		}

		const ogUrl = document.querySelector( 'meta[property="og:url"]' );
		if ( ogUrl && ogUrl.content ) {
			return ogUrl.content;
		}

		return window.location.href;
	}

	function getPageTitle() {
		const ogTitle = document.querySelector( 'meta[property="og:title"]' );
		if ( ogTitle && ogTitle.content ) {
			return ogTitle.content;
		}
		return document.title || '';
	}

	function buildShareUrl( template, pageUrl, pageTitle ) {
		return template
			.split( '{url}' )
			.join( encodeURIComponent( pageUrl ) )
			.split( '{title}' )
			.join( encodeURIComponent( pageTitle ) );
	}

	function init() {
		const links = document.querySelectorAll(
			'a.machete-share-block__button[data-share-url]'
		);

		if ( ! links.length ) {
			return;
		}

		const pageUrl = getCanonicalUrl();
		const pageTitle = getPageTitle();

		links.forEach( function ( link ) {
			link.href = buildShareUrl(
				link.getAttribute( 'data-share-url' ),
				pageUrl,
				pageTitle
			);
		} );
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
} )();
