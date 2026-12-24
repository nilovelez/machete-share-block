<?php
// This file is generated. Do not modify it manually.
return array(
	'build' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'machete/machete-share-block',
		'version' => '0.1.0',
		'title' => 'Social Share Block',
		'category' => 'widgets',
		'icon' => 'share',
		'description' => 'A social sharing block with toggleable networks, inline SVG icons, and automatic canonical URL detection.',
		'example' => array(
			'attributes' => array(
				'facebook' => true,
				'x' => true,
				'linkedin' => true,
				'whatsapp' => true,
				'pinterest' => true,
				'iconSize' => 16,
				'spacing' => 8,
				'buttonPadding' => 8,
				'fontSize' => 'medium'
			)
		),
		'supports' => array(
			'html' => false,
			'align' => true,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			),
			'color' => array(
				'text' => false,
				'background' => false,
				'link' => false
			),
			'typography' => array(
				'fontSize' => true,
				'__experimentalDefaultControls' => array(
					'fontSize' => true
				)
			)
		),
		'attributes' => array(
			'facebook' => array(
				'type' => 'boolean',
				'default' => true
			),
			'x' => array(
				'type' => 'boolean',
				'default' => true
			),
			'linkedin' => array(
				'type' => 'boolean',
				'default' => true
			),
			'whatsapp' => array(
				'type' => 'boolean',
				'default' => true
			),
			'pinterest' => array(
				'type' => 'boolean',
				'default' => true
			),
			'iconSize' => array(
				'type' => 'number',
				'default' => 16
			),
			'spacing' => array(
				'type' => 'number',
				'default' => 8
			),
			'buttonPadding' => array(
				'type' => 'number',
				'default' => 8
			),
			'fontSize' => array(
				'type' => 'string',
				'default' => 'medium'
			)
		),
		'textdomain' => 'machete-share-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js',
		'render' => 'file:./render.php'
	)
);
