/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __, sprintf } from '@wordpress/i18n';
import { useEffect, useRef } from '@wordpress/element';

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
	RangeControl,
	BaseControl,
	Button,
	ColorIndicator,
	Dropdown,
	DropdownMenu,
	MenuGroup,
	MenuItem,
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
import metadata from './block.json';

/**
 * The networks and the initial custom colors are defined in PHP
 * (class-machete-share-block.php), which prints them before this script.
 */
const NETWORKS = window.macheteShareBlock?.networks ?? [];
const INITIAL_COLORS = window.macheteShareBlock?.initialColors ?? {
	background: '#000000',
	text: '#ffffff',
};

const DEFAULT_NETWORKS = metadata.attributes.networks.default;

/**
 * Returns the networks of a list of keys, in its order and without the ones the
 * plugin doesn't have.
 *
 * @param {string[]} keys Network keys.
 * @return {Object[]} Networks.
 */
function findNetworks( keys ) {
	return [ ...new Set( keys ) ]
		.map( ( key ) => NETWORKS.find( ( network ) => network.key === key ) )
		.filter( Boolean );
}

const chevronUpIcon = (
	<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
		<path d="M6.5 12.4L12 8l5.5 4.4-.9 1.2L12 10l-4.5 3.6-1-1.2z" />
	</svg>
);

const chevronDownIcon = (
	<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
		<path d="M17.5 11.6L12 16l-5.5-4.4.9-1.2L12 14l4.5-3.6 1 1.2z" />
	</svg>
);

const removeIcon = (
	<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
		<path d="M12 13.06l3.712 3.713 1.061-1.06L13.061 12l3.712-3.712-1.06-1.06L12 10.938 8.288 7.227l-1.061 1.06L10.939 12l-3.712 3.712 1.06 1.061L12 13.061z" />
	</svg>
);

/**
 * A button of a network in the list. When it can't be used it stays focusable:
 * otherwise, moving a network to the end of the list would lose the focus.
 *
 * @param {Object}   props
 * @param {Element}  props.icon       Icon.
 * @param {string}   props.label      Accessible name.
 * @param {boolean}  props.isDisabled Whether the button can't be used.
 * @param {Function} props.onClick    Called on click, unless it is disabled.
 * @return {Element} Element to render.
 */
function NetworkButton( { icon, label, isDisabled, onClick } ) {
	return (
		<Button
			icon={ icon }
			label={ label }
			aria-disabled={ isDisabled }
			onClick={ isDisabled ? undefined : onClick }
		/>
	);
}

/**
 * The list of networks of the block, to add, remove and sort them.
 *
 * @param {Object}   props
 * @param {Object[]} props.networks Networks of the block.
 * @param {Function} props.onChange Receives the keys of the new list.
 * @return {Element} Element to render.
 */
function NetworkList( { networks, onChange } ) {
	const containerRef = useRef();
	// Selector of the button to focus when the focused one disappears.
	const nextFocusRef = useRef();

	useEffect( () => {
		if ( nextFocusRef.current ) {
			containerRef.current.querySelector( nextFocusRef.current )?.focus();
			nextFocusRef.current = undefined;
		}
	}, [ networks ] );

	const keys = networks.map( ( network ) => network.key );
	const missing = NETWORKS.filter(
		( network ) => ! keys.includes( network.key )
	);

	const move = ( index, newIndex ) => {
		const newKeys = [ ...keys ];
		newKeys[ index ] = keys[ newIndex ];
		newKeys[ newIndex ] = keys[ index ];
		onChange( newKeys );
	};

	const remove = ( key ) => {
		nextFocusRef.current = '.machete-share-block-networks__add button';
		onChange( keys.filter( ( current ) => current !== key ) );
	};

	const add = ( key ) => {
		if ( missing.length === 1 ) {
			// The "Add network" button disappears.
			nextFocusRef.current = 'li:last-child button';
		}
		onChange( [ ...keys, key ] );
	};

	return (
		<div ref={ containerRef }>
			<ul className="machete-share-block-networks">
				{ networks.map( ( { key, label, icon }, index ) => (
					<li key={ key }>
						<span
							className="machete-share-block-networks__icon"
							dangerouslySetInnerHTML={ { __html: icon } }
						/>
						<span className="machete-share-block-networks__name">
							{ label }
						</span>
						<NetworkButton
							icon={ chevronUpIcon }
							label={ sprintf(
								/* translators: %s: social network name */
								__( 'Move %s up', 'machete-share-block' ),
								label
							) }
							isDisabled={ index === 0 }
							onClick={ () => move( index, index - 1 ) }
						/>
						<NetworkButton
							icon={ chevronDownIcon }
							label={ sprintf(
								/* translators: %s: social network name */
								__( 'Move %s down', 'machete-share-block' ),
								label
							) }
							isDisabled={ index === networks.length - 1 }
							onClick={ () => move( index, index + 1 ) }
						/>
						<NetworkButton
							icon={ removeIcon }
							label={ sprintf(
								/* translators: %s: social network name */
								__( 'Remove %s', 'machete-share-block' ),
								label
							) }
							isDisabled={ networks.length === 1 }
							onClick={ () => remove( key ) }
						/>
					</li>
				) ) }
			</ul>
			{ missing.length > 0 && (
				<DropdownMenu
					className="machete-share-block-networks__add"
					icon={ null }
					label={ __( 'Add network', 'machete-share-block' ) }
					text={ __( 'Add network', 'machete-share-block' ) }
					toggleProps={ {
						variant: 'secondary',
						showTooltip: false,
						__next40pxDefaultSize: true,
					} }
				>
					{ ( { onClose } ) => (
						<MenuGroup>
							{ missing.map( ( { key, label, icon } ) => (
								<MenuItem
									key={ key }
									onClick={ () => {
										add( key );
										onClose();
									} }
								>
									<span
										className="machete-share-block-networks__icon"
										dangerouslySetInnerHTML={ {
											__html: icon,
										} }
									/>
									{ label }
								</MenuItem>
							) ) }
						</MenuGroup>
					) }
				</DropdownMenu>
			) }
		</div>
	);
}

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
		networks,
		iconSize,
		spacing,
		buttonPadding,
		showLabels,
		showLabelsOnMobile,
		buttonColor,
		buttonTextColor,
	} = attributes;

	// A list without any known network is the same as no list.
	let activeNetworks = findNetworks( networks );
	if ( activeNetworks.length === 0 ) {
		activeNetworks = findNetworks( DEFAULT_NETWORKS );
	}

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

	// When the text of the buttons is shown, from the two attributes that store it.
	let textMode = 'desktop';
	let textModeHelp = __(
		'Icon and text. On mobile, only the icon.',
		'machete-share-block'
	);
	if ( ! showLabels ) {
		textMode = 'never';
		textModeHelp = __(
			'Only the icon on every screen.',
			'machete-share-block'
		);
	} else if ( showLabelsOnMobile ) {
		textMode = 'always';
		textModeHelp = __(
			'Icon and text on every screen.',
			'machete-share-block'
		);
	}

	const buttonStyle = { padding: buttonPadding + 'px' };
	if ( hasCustomColors ) {
		buttonStyle.backgroundColor = backgroundValue;
		buttonStyle.color = textValue;
	}

	const blockProps = useBlockProps( {
		className:
			textMode === 'desktop'
				? 'wp-machete-share-block machete-share-block--mobile-icons'
				: 'wp-machete-share-block',
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Social Networks', 'machete-share-block' ) }
					initialOpen={ true }
				>
					<NetworkList
						networks={ activeNetworks }
						onChange={ ( value ) =>
							setAttributes( { networks: value } )
						}
					/>
				</PanelBody>
				<PanelBody
					title={ __( 'Appearance', 'machete-share-block' ) }
					initialOpen={ true }
				>
					<ToggleGroupControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						isBlock
						label={ __( 'Show text', 'machete-share-block' ) }
						help={ textModeHelp }
						value={ textMode }
						onChange={ ( mode ) =>
							setAttributes( {
								showLabels: mode !== 'never',
								showLabelsOnMobile: mode === 'always',
							} )
						}
					>
						<ToggleGroupControlOption
							value="always"
							label={ __( 'Always', 'machete-share-block' ) }
						/>
						<ToggleGroupControlOption
							value="desktop"
							label={ __( 'Desktop', 'machete-share-block' ) }
						/>
						<ToggleGroupControlOption
							value="never"
							label={ __( 'Never', 'machete-share-block' ) }
						/>
					</ToggleGroupControl>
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
			</div>
		</>
	);
}
