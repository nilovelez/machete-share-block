<?php
/**
 * Social Share Block: networks, what each block shares, and its output.
 *
 * @package MacheteSocialShareBlock
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Social Share Block.
 */
class Machete_Share_Block {

	/**
	 * The last query that set up the current post.
	 *
	 * @var WP_Query|null
	 */
	private static $query = null;

	/**
	 * Adds the hooks the block needs, besides its registration.
	 */
	public static function init() {
		add_action( 'the_post', array( __CLASS__, 'remember_query' ), 10, 2 );
		add_action( 'enqueue_block_editor_assets', array( __CLASS__, 'add_editor_data' ) );
	}

	/**
	 * Returns the available networks. This is their only definition: the editor
	 * and the frontend script get their data from here.
	 *
	 * In shareUrl, {url} and {title} are replaced by the encoded values.
	 *
	 * @return array[] Networks, by key.
	 */
	public static function get_networks() {
		return array(
			'x'         => array(
				'label'       => 'X',
				'buttonLabel' => __( 'Post this', 'machete-share-block' ),
				'shareUrl'    => 'https://x.com/intent/post?url={url}&text={title}',
				'icon'        => '<svg viewBox="1.25 1.2 21.6 21.6"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
			),
			'facebook'  => array(
				'label'       => 'Facebook',
				'buttonLabel' => __( 'Share this', 'machete-share-block' ),
				'shareUrl'    => 'https://www.facebook.com/sharer/sharer.php?u={url}',
				'icon'        => '<svg viewBox="2 2 20 20"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>',
			),
			'linkedin'  => array(
				'label'       => 'LinkedIn',
				'buttonLabel' => __( 'Share this', 'machete-share-block' ),
				'shareUrl'    => 'https://www.linkedin.com/shareArticle?url={url}',
				'icon'        => '<svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
			),
			'whatsapp'  => array(
				'label'       => 'WhatsApp',
				'buttonLabel' => __( 'Send this', 'machete-share-block' ),
				'shareUrl'    => 'https://api.whatsapp.com/send?text={title}%20{url}',
				'icon'        => '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
			),
			'pinterest' => array(
				'label'       => 'Pinterest',
				'buttonLabel' => __( 'Pin this', 'machete-share-block' ),
				'shareUrl'    => 'https://pinterest.com/pin/create/button/?url={url}&description={title}',
				'icon'        => '<svg viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641 0 12.017 0z"/></svg>',
			),
		);
	}

	/**
	 * Returns the networks a block shows, in its order.
	 *
	 * Networks the plugin doesn't have are ignored, so one that closes disappears
	 * from every block when it is removed from the plugin. If none is left, the
	 * block shows the default ones.
	 *
	 * @param array $attributes Block attributes.
	 * @return array[] Networks, by key.
	 */
	private static function get_block_networks( $attributes ) {
		$block_type = WP_Block_Type_Registry::get_instance()->get_registered( 'machete/machete-share-block' );
		$default    = $block_type->attributes['networks']['default'];
		$available  = self::get_networks();

		// WordPress accepts a text as a list, if someone edits the block by hand.
		$stored = $attributes['networks'] ?? array();
		if ( ! is_array( $stored ) ) {
			$stored = array();
		}

		foreach ( array( $stored, $default ) as $keys ) {
			$networks = array();
			foreach ( $keys as $key ) {
				if ( isset( $available[ $key ] ) ) {
					$networks[ $key ] = $available[ $key ];
				}
			}
			if ( $networks ) {
				return $networks;
			}
		}

		return array();
	}

	/**
	 * Passes the networks and the initial custom colors to the block editor script.
	 */
	public static function add_editor_data() {
		$networks = array();
		foreach ( self::get_networks() as $key => $network ) {
			$networks[] = array(
				'key'         => $key,
				'label'       => $network['label'],
				'buttonLabel' => $network['buttonLabel'],
				'icon'        => $network['icon'],
			);
		}

		$data = array(
			'networks'      => $networks,
			'initialColors' => self::get_initial_colors(),
		);

		wp_add_inline_script(
			generate_block_asset_handle( 'machete/machete-share-block', 'editorScript' ),
			'window.macheteShareBlock = ' . wp_json_encode( $data, JSON_HEX_TAG | JSON_HEX_AMP ) . ';',
			'before'
		);
	}

	/**
	 * Remembers the query that sets up the current post.
	 *
	 * @param WP_Post  $post  The current post.
	 * @param WP_Query $query The query it belongs to.
	 */
	public static function remember_query( $post, $query ) {
		self::$query = $query;
	}

	/**
	 * Whether the current post is an item of a running post loop.
	 *
	 * Outside a loop there is a current post too: on an archive, WordPress sets
	 * it to the first post of the list before printing the header.
	 *
	 * @return bool
	 */
	private static function is_loop_item() {
		return self::$query && self::$query->in_the_loop;
	}

	/**
	 * Decides what the block being rendered shares.
	 *
	 * Inside a post loop, the post. Anywhere else (header, footer, content of a
	 * page...), the page the visitor is on, even if it is a list of posts.
	 *
	 * @return array {
	 *     @type string $url     URL to share.
	 *     @type string $title   Title to share, as plain text.
	 *     @type bool   $is_page Whether it is the current page.
	 * }
	 */
	private static function get_share_target() {
		$post_id = get_the_ID();
		$is_page = false;

		// Without a page being displayed (REST API, cron...), only the post makes sense.
		if ( did_action( 'template_redirect' ) ) {
			if ( is_singular() && ( ! self::is_loop_item() || get_queried_object_id() === $post_id ) ) {
				$post_id = get_queried_object_id();
				$is_page = true;
			} elseif ( ! self::is_loop_item() ) {
				$post_id = 0;
				$is_page = true;
			}
		}

		if ( $post_id ) {
			$url = wp_get_canonical_url( $post_id );
			if ( ! $url ) {
				$url = get_permalink( $post_id );
			}
			$title = get_the_title( $post_id );
		} elseif ( $is_page ) {
			$url   = get_pagenum_link( max( 1, (int) get_query_var( 'paged' ) ), false );
			$title = wp_get_document_title();
		} else {
			$url   = home_url( '/' );
			$title = get_bloginfo( 'name' );
		}

		return array(
			'url'     => $url,
			'title'   => html_entity_decode( wp_strip_all_tags( $title ), ENT_QUOTES, 'UTF-8' ),
			'is_page' => $is_page,
		);
	}

	/**
	 * Returns the colors a block starts with when custom colors are chosen: the
	 * ones the Button block has in the active theme.
	 *
	 * @return array {
	 *     @type string $background Palette color name or hexadecimal color.
	 *     @type string $text       Palette color name or hexadecimal color.
	 * }
	 */
	private static function get_initial_colors() {
		static $colors = null;
		if ( null !== $colors ) {
			return $colors;
		}

		$block   = wp_get_global_styles( array( 'color' ), array( 'block_name' => 'core/button' ) );
		$element = wp_get_global_styles( array( 'elements', 'button', 'color' ) );

		$colors = array();
		foreach ( array( 'background', 'text' ) as $property ) {
			// If the block has no colors, WordPress returns all the styles instead,
			// where "background" is an array.
			$value = $block[ $property ] ?? null;
			if ( ! is_string( $value ) ) {
				$value = $element[ $property ] ?? null;
			}
			$colors[ $property ] = is_string( $value ) ? self::parse_theme_color( $value ) : '';
		}

		// One theme color with one of ours could be impossible to read.
		if ( ! $colors['background'] || ! $colors['text'] ) {
			$colors = array(
				'background' => '#000000',
				'text'       => '#ffffff',
			);
		}

		return $colors;
	}

	/**
	 * Converts a color of the theme styles to the format the block stores.
	 *
	 * @param string $value Color, such as #fff or var(--wp--preset--color--primary).
	 * @return string Palette color name, hexadecimal color, or empty if it is neither.
	 */
	private static function parse_theme_color( $value ) {
		if ( ! preg_match( '/^(?:var\(--wp--preset--color--|var:preset\|color\|)([\w-]+)/', $value, $matches ) ) {
			return (string) sanitize_hex_color( $value );
		}

		foreach ( wp_get_global_settings( array( 'color', 'palette' ) ) as $palette ) {
			foreach ( $palette as $color ) {
				if ( _wp_to_kebab_case( $color['slug'] ) === _wp_to_kebab_case( $matches[1] ) ) {
					return $color['slug'];
				}
			}
		}

		return '';
	}

	/**
	 * Returns a stored color as a CSS value.
	 *
	 * @param string $color    Palette color name or hexadecimal color.
	 * @param string $fallback CSS value to use if the color is empty, not valid, or
	 *                         not in the palette of the theme.
	 * @return string
	 */
	private static function get_css_color( $color, $fallback ) {
		if ( '#' === substr( $color, 0, 1 ) ) {
			$hex_color = sanitize_hex_color( $color );
			return $hex_color ? $hex_color : $fallback;
		}

		$slug = _wp_to_kebab_case( sanitize_html_class( $color ) );
		if ( '' === $slug ) {
			return $fallback;
		}

		return 'var(--wp--preset--color--' . $slug . ', ' . $fallback . ')';
	}

	/**
	 * Returns the inline styles for the custom colors of the buttons.
	 *
	 * Without any color stored, the buttons have the color of their network. With
	 * only one of them, the other is the initial one.
	 *
	 * @param array $attributes Block attributes.
	 * @return string CSS declarations, or empty if there are no custom colors.
	 */
	private static function get_color_styles( $attributes ) {
		$background = $attributes['buttonColor'] ?? '';
		$text       = $attributes['buttonTextColor'] ?? '';

		if ( '' === $background && '' === $text ) {
			return '';
		}

		$initial            = self::get_initial_colors();
		$initial_background = self::get_css_color( $initial['background'], '#000000' );
		$initial_text       = self::get_css_color( $initial['text'], '#ffffff' );

		return 'background-color:' . self::get_css_color( $background, $initial_background ) . ';'
			. 'color:' . self::get_css_color( $text, $initial_text ) . ';';
	}

	/**
	 * Returns the HTML of the block.
	 *
	 * @param array $attributes Block attributes.
	 * @return string
	 */
	public static function render( $attributes ) {
		$icon_size      = isset( $attributes['iconSize'] ) ? absint( $attributes['iconSize'] ) : 16;
		$spacing        = isset( $attributes['spacing'] ) ? absint( $attributes['spacing'] ) : 8;
		$button_padding = isset( $attributes['buttonPadding'] ) ? absint( $attributes['buttonPadding'] ) : 12;
		$show_labels    = $attributes['showLabels'] ?? true;
		$button_style   = 'padding:' . $button_padding . 'px;' . self::get_color_styles( $attributes );

		$target = self::get_share_target();
		$items  = '';

		foreach ( self::get_block_networks( $attributes ) as $key => $network ) {
			$href = str_replace(
				array( '{url}', '{title}' ),
				array( rawurlencode( $target['url'] ), rawurlencode( $target['title'] ) ),
				$network['shareUrl']
			);

			$items .= '<li class="machete-share-block__item">';
			$items .= '<a class="machete-share-block__button machete-share-block__button--' . esc_attr( $key ) . '"';
			$items .= ' href="' . esc_url( $href ) . '"';
			if ( $target['is_page'] ) {
				// The frontend script fills it in with the canonical URL of the page.
				$items .= ' data-share-url="' . esc_attr( $network['shareUrl'] ) . '"';
			}
			$items .= ' target="_blank"';
			$items .= ' rel="nofollow noopener"';
			$items .= ' style="' . esc_attr( $button_style ) . '"';
			/* translators: %s: social network name */
			$items .= ' aria-label="' . esc_attr( sprintf( __( 'Share on %s', 'machete-share-block' ), $network['label'] ) ) . '">';
			$items .= '<span class="machete-share-block__icon" style="width:' . esc_attr( $icon_size ) . 'px;height:' . esc_attr( $icon_size ) . 'px;">';
			$items .= $network['icon'];
			$items .= '</span>';
			if ( $show_labels ) {
				$items .= '<span class="machete-share-block__label">' . esc_html( $network['buttonLabel'] ) . '</span>';
			}
			$items .= '</a>';
			$items .= '</li>';
		}

		if ( '' === $items ) {
			return '';
		}

		// The text is hidden with CSS, because the same page can be cached for every device.
		$wrapper_attributes = array();
		if ( $show_labels && empty( $attributes['showLabelsOnMobile'] ) ) {
			$wrapper_attributes['class'] = 'machete-share-block--mobile-icons';
		}

		return '<div ' . get_block_wrapper_attributes( $wrapper_attributes ) . '><ul class="machete-share-block__list" style="gap:' . esc_attr( $spacing ) . 'px;">' . $items . '</ul></div>';
	}
}
