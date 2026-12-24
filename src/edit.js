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
import {
	useBlockProps,
	InspectorControls,
	ColorPalette,
	ContrastChecker,
	// eslint-disable-next-line @wordpress/no-unsafe-wp-apis -- No stable way to get all the palettes the theme allows, with their names.
	__experimentalUseMultipleOriginColorsAndGradients as useMultipleOriginColorsAndGradients,
} from '@wordpress/block-editor';

import {
	PanelBody,
	ToggleControl,
	RangeControl,
	BaseControl,
	Button,
	ColorIndicator,
	Dropdown,
	// eslint-disable-next-line @wordpress/no-unsafe-wp-apis -- The segmented control of the editor has no stable version.
	__experimentalToggleGroupControl as ToggleGroupControl,
	// eslint-disable-next-line @wordpress/no-unsafe-wp-apis -- Part of ToggleGroupControl.
	__experimentalToggleGroupControlOption as ToggleGroupControlOption,
} from '@wordpress/components';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The networks and the initial custom colors are defined in PHP
 * (class-machete-share-block.php), which prints them before this script.
 */
const NETWORKS = window.macheteShareBlock?.networks ?? [];
const INITIAL_COLORS = window.macheteShareBlock?.initialColors ?? {
	background: '#000000',
	text: '#ffffff',
};

/**
 * A row that shows a color and opens the editor's color palette to change it.
 *
 * @param {Object}   props
 * @param {string}   props.label               Name of the color.
 * @param {string}   props.value               Current color, as a CSS value.
 * @param {Function} props.onChange            Receives the new color, as a CSS value.
 * @param {Object[]} props.palettes            Color palettes of the editor.
 * @param {boolean}  props.disableCustomColors Whether only palette colors are allowed.
 * @return {Element} Element to render.
 */
function ColorRow( { label, value, onChange, palettes, disableCustomColors } ) {
	return (
		<Dropdown
			className="machete-share-block-colors__row"
			popoverProps={ {
				placement: 'left-start',
				offset: 36,
				shift: true,
			} }
			renderToggle={ ( { isOpen, onToggle } ) => (
				<Button
					className="machete-share-block-colors__button"
					onClick={ onToggle }
					aria-expanded={ isOpen }
				>
					<ColorIndicator colorValue={ value } />
					<span>{ label }</span>
				</Button>
			) }
			renderContent={ () => (
				<div className="machete-share-block-colors__palette">
					<ColorPalette
						aria-label={ label }
						colors={ palettes }
						disableCustomColors={ disableCustomColors }
						clearable={ false }
						value={ value }
						onChange={ onChange }
					/>
				</div>
			) }
		/>
	);
}

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @param {Object}   props
 * @param {Object}   props.attributes    Block attributes.
 * @param {Function} props.setAttributes Updates the block attributes.
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const {
		facebook,
		x,
		linkedin,
		whatsapp,
		pinterest,
		iconSize,
		spacing,
		buttonPadding,
		showLabels,
		buttonColor,
		buttonTextColor,
	} = attributes;

	const networkState = { facebook, x, linkedin, whatsapp, pinterest };

	const activeNetworks = NETWORKS.filter( ( n ) => networkState[ n.key ] );

	const { colors: palettes, disableCustomColors } =
		useMultipleOriginColorsAndGradients();
	const paletteColors = palettes.flatMap( ( palette ) => palette.colors );

	// There is no attribute for the mode: any stored color means custom colors.
	const hasCustomColors = !! ( buttonColor || buttonTextColor );

	// Colors are stored as the name of a palette color, or as a hexadecimal color.
	const findColor = ( stored ) => {
		if ( stored?.startsWith( '#' ) ) {
			return stored;
		}
		return paletteColors.find( ( color ) => color.slug === stored )?.color;
	};

	const backgroundValue =
		findColor( buttonColor ) ?? findColor( INITIAL_COLORS.background );
	const textValue =
		findColor( buttonTextColor ) ?? findColor( INITIAL_COLORS.text );

	const setColor = ( attribute, value ) => {
		const paletteColor = paletteColors.find(
			( color ) => color.color === value
		);
		setAttributes( { [ attribute ]: paletteColor?.slug ?? value } );
	};

	const setColorMode = ( mode ) => {
		const isCustom = mode === 'custom';
		setAttributes( {
			buttonColor: isCustom ? INITIAL_COLORS.background : undefined,
			buttonTextColor: isCustom ? INITIAL_COLORS.text : undefined,
		} );
	};

	const buttonStyle = { padding: buttonPadding + 'px' };
	if ( hasCustomColors ) {
		buttonStyle.backgroundColor = backgroundValue;
		buttonStyle.color = textValue;
	}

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
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Show text', 'machete-share-block' ) }
						checked={ showLabels }
						onChange={ ( value ) =>
							setAttributes( { showLabels: value } )
						}
					/>
					<BaseControl
						__nextHasNoMarginBottom
						className="machete-share-block-colors"
					>
						<ToggleGroupControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							isBlock
							label={ __(
								'Button colors',
								'machete-share-block'
							) }
							value={ hasCustomColors ? 'custom' : 'network' }
							onChange={ setColorMode }
						>
							<ToggleGroupControlOption
								value="network"
								label={ __(
									'Network colors',
									'machete-share-block'
								) }
							/>
							<ToggleGroupControlOption
								value="custom"
								label={ __( 'Custom', 'machete-share-block' ) }
							/>
						</ToggleGroupControl>
						{ hasCustomColors && (
							<>
								<div className="machete-share-block-colors__rows">
									<ColorRow
										label={ __(
											'Background',
											'machete-share-block'
										) }
										value={ backgroundValue }
										onChange={ ( value ) =>
											setColor( 'buttonColor', value )
										}
										palettes={ palettes }
										disableCustomColors={
											disableCustomColors
										}
									/>
									<ColorRow
										label={ __(
											'Text and icon',
											'machete-share-block'
										) }
										value={ textValue }
										onChange={ ( value ) =>
											setColor( 'buttonTextColor', value )
										}
										palettes={ palettes }
										disableCustomColors={
											disableCustomColors
										}
									/>
								</div>
								<ContrastChecker
									backgroundColor={ backgroundValue }
									textColor={ textValue }
								/>
							</>
						) }
					</BaseControl>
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
						label={ __(
							'Button padding (px)',
							'machete-share-block'
						) }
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
							<li
								key={ network.key }
								className="machete-share-block__item"
							>
								<span
									className={ `machete-share-block__button machete-share-block__button--${ network.key }` }
									aria-label={ network.label }
									style={ buttonStyle }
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
									{ showLabels && (
										<span className="machete-share-block__label">
											{ network.buttonLabel }
										</span>
									) }
								</span>
							</li>
						) ) }
					</ul>
				) }
			</div>
		</>
	);
}
