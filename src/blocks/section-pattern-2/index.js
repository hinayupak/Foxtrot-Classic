import { registerBlockType } from '@wordpress/blocks';
import { InnerBlocks } from '@wordpress/block-editor';
import './style.scss';
import Edit from './edit';
import metadata from './block.json';

registerBlockType( metadata.name, {
    edit: Edit,
    // IMPORTANT: This line is required to save the columns to the DB
    save: () => <InnerBlocks.Content /> 
} );