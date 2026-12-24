
/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';

import {
	PanelBody,
	ToggleControl,
	RangeControl,
} from '@wordpress/components';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The networks are defined in PHP (class-machete-share-block.php), which prints
 * them before this script.
 */
const NETWORKS = window.macheteShareBlock?.networks ?? [];

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const { facebook, x, linkedin, whatsapp, pinterest, iconSize, spacing, buttonPadding } = attributes;

	const networkState = { facebook, x, linkedin, whatsapp, pinterest };

	const activeNetworks = NETWORKS.filter( ( n ) => networkState[ n.key ] );

	const blockProps = useBlockProps( {
		className: 'wp-machete-share-block',
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Social Networks', 'machete-share-block' ) }
					initialOpen={ true }
				>
					{ NETWORKS.map( ( network ) => (
						<ToggleControl
							key={ network.key }
							__nextHasNoMarginBottom
							label={ network.label }
							checked={ !! networkState[ network.key ] }
							onChange={ ( value ) =>
								setAttributes( { [ network.key ]: value } )
							}
						/>
					) ) }
				</PanelBody>
				<PanelBody
					title={ __( 'Appearance', 'machete-share-block' ) }
					initialOpen={ true }
				>
					<RangeControl
						__nextHasNoMarginBottom
						label={ __( 'Icon size (px)', 'machete-share-block' ) }
						value={ iconSize }
						onChange={ ( value ) =>
							setAttributes( { iconSize: value } )
						}
						min={ 16 }
						max={ 64 }
					/>
					<RangeControl
						__nextHasNoMarginBottom
						label={ __( 'Spacing (px)', 'machete-share-block' ) }
						value={ spacing }
						onChange={ ( value ) =>
							setAttributes( { spacing: value } )
						}
						min={ 0 }
						max={ 40 }
					/>
					<RangeControl
						__nextHasNoMarginBottom
						label={ __( 'Button padding (px)', 'machete-share-block' ) }
						value={ buttonPadding }
						onChange={ ( value ) =>
							setAttributes( { buttonPadding: value } )
						}
						min={ 0 }
						max={ 40 }
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				{ activeNetworks.length === 0 && (
					<p className="machete-share-block__empty">
						{ __(
							'Enable at least one social network in the block settings.',
							'machete-share-block'
						) }
					</p>
				) }
				{ activeNetworks.length > 0 && (
					<ul
						className="machete-share-block__list"
						style={ { gap: spacing + 'px' } }
					>
						{ activeNetworks.map( ( network ) => (
							<li key={ network.key } className="machete-share-block__item">
								<span
									className={ `machete-share-block__button machete-share-block__button--${ network.key }` }
									aria-label={ network.label }
									style={ { padding: buttonPadding + 'px' } }
								>
									<span
										className="machete-share-block__icon"
										style={ {
											width: iconSize + 'px',
											height: iconSize + 'px',
										} }
										dangerouslySetInnerHTML={ {
											__html: network.icon,
										} }
									/>
									<span className="machete-share-block__label">
										{ network.buttonLabel }
									</span>
								</span>
							</li>
						) ) }
					</ul>
				) }
			</div>
		</>
	);
}
