import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';
import './style.scss';
import Edit from './edit';
import metadata from './block.json';

registerBlockType( metadata.name, {
    edit: Edit,
    // This tells WP to save the Inner Blocks structure to the database.
    save: () => <InnerBlocks.Content /> 
} );