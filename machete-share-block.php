<?php
/**
 * Plugin Name:       Machete Social Share Block
 * Description:       A social sharing block with toggleable networks, inline SVG icons, and automatic canonical URL detection.
 * Version:           0.1.1
 * Requires at least: 6.4
 * Requires PHP:      7.4
 * Author:            Nilo Vélez
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       machete-share-block
 *
 * @package MacheteSocialShareBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once __DIR__ . '/build/class-machete-share-block.php';
Machete_Share_Block::init();

if ( ! function_exists( 'machete_share_block_init' ) ) {
	/**
	 * Registers the block from its compiled files.
	 */
	function machete_share_block_init() {
		register_block_type( __DIR__ . '/build/' );
	}
}
add_action( 'init', 'machete_share_block_init' );
