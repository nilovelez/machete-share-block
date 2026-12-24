<?php
/**
 * Render callback for the Social Share Block.
 *
 * @package MacheteSocialShareBlock
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Block default content.
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Built from escaped attributes and static SVG markup.
echo Machete_Share_Block::render( $attributes );
