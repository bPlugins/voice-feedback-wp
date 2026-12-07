/**
 * Sanitize an SVG icon string before it is rendered as HTML.
 *
 * Icons are stored in block attributes, which any user who can edit a post can
 * change. Only plain SVG drawing markup is kept: scripts, event handlers,
 * external references and HTML elements are removed.
 */

const ALLOWED_TAGS = new Set( [
	'svg',
	'g',
	'path',
	'circle',
	'ellipse',
	'line',
	'polyline',
	'polygon',
	'rect',
	'defs',
	'lineargradient',
	'radialgradient',
	'stop',
	'clippath',
	'mask',
	'title',
	'desc',
	'symbol',
] );

const ALLOWED_ATTRS = new Set( [
	'xmlns',
	'viewbox',
	'width',
	'height',
	'fill',
	'fill-rule',
	'fill-opacity',
	'clip-rule',
	'clip-path',
	'mask',
	'stroke',
	'stroke-width',
	'stroke-linecap',
	'stroke-linejoin',
	'stroke-miterlimit',
	'stroke-dasharray',
	'stroke-dashoffset',
	'stroke-opacity',
	'strokewidth',
	'opacity',
	'd',
	'cx',
	'cy',
	'r',
	'rx',
	'ry',
	'x',
	'y',
	'x1',
	'x2',
	'y1',
	'y2',
	'points',
	'transform',
	'offset',
	'stop-color',
	'stop-opacity',
	'gradientunits',
	'gradienttransform',
	'id',
	'class',
	'version',
	'aria-hidden',
	'role',
	'focusable',
	'preserveaspectratio',
] );

const cache = new Map();

const cleanNode = ( node ) => {
	[ ...node.children ].forEach( ( child ) => {
		if ( ! ALLOWED_TAGS.has( child.tagName.toLowerCase() ) ) {
			child.remove();
			return;
		}
		cleanNode( child );
	} );

	[ ...node.attributes ].forEach( ( attr ) => {
		const name = attr.name.toLowerCase();
		const value = attr.value.toLowerCase();
		if (
			! ALLOWED_ATTRS.has( name ) ||
			value.includes( 'javascript:' ) ||
			( value.includes( 'url(' ) &&
				! /^url\(\s*#[\w-]+\s*\)$/.test( value.trim() ) ) ||
			value.includes( 'expression(' )
		) {
			node.removeAttribute( attr.name );
		}
	} );
};

const sanitizeSvg = ( svg ) => {
	if ( typeof svg !== 'string' || '' === svg.trim() ) {
		return '';
	}
	if ( cache.has( svg ) ) {
		return cache.get( svg );
	}

	let result = '';
	try {
		// Parse as HTML (not XML) so slightly malformed icons still work.
		const doc = new window.DOMParser().parseFromString(
			svg.trim(),
			'text/html'
		);
		const root = doc.body.querySelector( 'svg' );
		if ( root ) {
			cleanNode( root );
			result = root.outerHTML;
		}
	} catch ( e ) {
		result = '';
	}

	cache.set( svg, result );
	return result;
};

export default sanitizeSvg;
