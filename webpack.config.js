const defaultConfig = require( '@wordpress/scripts/config/webpack.config' );
const path = require( 'path' );

module.exports = {
	...defaultConfig,
	entry: {
		// 1. This function call keeps the auto-scanner working. 
		// It finds all block.json files in /src/blocks/ automatically.
		...defaultConfig.entry(), 

		// 2. Your Global Theme Assets
		// I recommend renaming 'index' to 'theme' or 'main' to prevent 
		// conflict with the default block index files.
		'theme': path.resolve( process.cwd(), 'src/js/index.js' ), 
		'editor': path.resolve( process.cwd(), 'src/js/editor.js' ),
	},
};