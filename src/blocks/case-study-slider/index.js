import { registerBlockType } from '@wordpress/blocks';
import './style.scss';
import Edit from './edit';
import metadata from './block.json';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

registerBlockType( metadata.name, {
	edit: Edit,
	// No save function needed because we use render.php
} );