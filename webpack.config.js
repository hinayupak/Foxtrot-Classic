const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const path = require( 'path' );

module.exports = {
	...defaultConfig,
	entry: {
		// Frontend Assets
		'index': path.resolve( process.cwd(), 'src/js/index.js' ),
		// Editor-Only Assets (Sidebar)
		'editor': path.resolve( process.cwd(), 'src/js/editor.js' ),
	},
};