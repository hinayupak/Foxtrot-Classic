import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    InspectorControls, 
    MediaUpload, 
    MediaUploadCheck, 
    InnerBlocks 
} from '@wordpress/block-editor';
import { 
    PanelBody, 
    Button, 
    BaseControl, 
    TextareaControl, 
    __experimentalUnitControl as UnitControl 
} from '@wordpress/components';
import { useSelect } from '@wordpress/data'; // to fetch page title

import blockPreviewImage from './assets/preview.jpg'; 

export default function Edit( { attributes, setAttributes } ) {
    const { 
        bgVideoId, bgVideoUrl, bgImageId, bgImageUrl, bgFilter,
        minHeightSm, minHeightMd, minHeightLg, minHeightXl, minHeightXxl,
        isPreview
    } = attributes;

    // Fetch the current Page/Post title
    const pageTitle = useSelect( ( select ) => {
        return select( 'core/editor' ).getEditedPostAttribute( 'title' );
    }, [] );

    // Default content
    const HERO_TEMPLATE = [
        [ 'core/heading', { 
            level: 1, 
            content: pageTitle || __( 'Hero Title', 'foxtrot' ), 
            className: 'heading' 
        } ],
        [ 'core/paragraph', { 
            placeholder: __( 'Add a short description...', 'foxtrot' ),
            content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit suspendisse varius.',
            className: 'long-text' 
        } ],
    ];

    if ( isPreview ) {
        return <img src={ blockPreviewImage } alt="" style={ { width: '100%', height: 'auto' } } />;
    }

    const blockStyle = {
        '--hero-2-h-sm': minHeightSm || '421px',
        ...( minHeightMd && { '--hero-2-h-md': minHeightMd } ),
        ...( minHeightLg && { '--hero-2-h-lg': minHeightLg } ),
        ...( minHeightXl && { '--hero-2-h-xl': minHeightXl } ),
        ...( minHeightXxl && { '--hero-2-h-xxl': minHeightXxl } ),
    };

    return (
        <>
            <InspectorControls>
                <PanelBody title={ __( 'Background & Overlay', 'foxtrot' ) } initialOpen={ false }>
                    <BaseControl label="Background Video">
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={ ( m ) => setAttributes( { bgVideoId: m.id, bgVideoUrl: m.url } ) }
                                allowedTypes={ [ 'video' ] }
                                render={ ( { open } ) => (
                                    <Button variant="secondary" onClick={ open }>
                                        { bgVideoId ? __( 'Replace Video', 'foxtrot' ) : __( 'Upload Video', 'foxtrot' ) }
                                    </Button>
                                ) }
                            />
                        </MediaUploadCheck>
                        { bgVideoUrl && <Button variant="link" isDestructive onClick={() => setAttributes({ bgVideoId: 0, bgVideoUrl: '' })}>Remove</Button> }
                    </BaseControl>
                    <hr />
                    <BaseControl label="Background Image">
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={ ( m ) => setAttributes( { bgImageId: m.id, bgImageUrl: m.url } ) }
                                allowedTypes={ [ 'image' ] }
                                render={ ( { open } ) => (
                                    <Button variant="secondary" onClick={ open }>
                                        { bgImageId ? __( 'Replace Image', 'foxtrot' ) : __( 'Upload Image', 'foxtrot' ) }
                                    </Button>
                                ) }
                            />
                        </MediaUploadCheck>
                        { bgImageUrl && <Button variant="link" isDestructive onClick={ () => setAttributes( { bgImageId: 0, bgImageUrl: '' } ) }>Remove</Button> }
                    </BaseControl>
                    <hr />
                    <TextareaControl
                        label={ __( 'Background Overlay (CSS)', 'foxtrot' ) }
                        value={ bgFilter }
                        onChange={ ( val ) => setAttributes( { bgFilter: val } ) }
                        rows={ 3 }
                    />
                </PanelBody>
                <PanelBody title={ __( 'Layout & Dimensions', 'foxtrot' ) } initialOpen={ false }>
                    <UnitControl label="Mobile Height" value={ minHeightSm } onChange={ ( v ) => setAttributes( { minHeightSm: v } ) } />
                    <UnitControl label="Tablet Height" value={ minHeightMd } onChange={ ( v ) => setAttributes( { minHeightMd: v } ) } />
                    <UnitControl label="Desktop Height" value={ minHeightLg } onChange={ ( v ) => setAttributes( { minHeightLg: v } ) } />
                </PanelBody>
            </InspectorControls>

            <div { ...useBlockProps( { className: 'foxtrot-block hero-2-block', style: blockStyle } ) }>
                <div className="hero-2-block__background">
                    { bgVideoUrl ? (
                        <video src={ bgVideoUrl } autoPlay muted loop playsInline />
                    ) : (
                        bgImageUrl && <img src={ bgImageUrl } alt="" />
                    ) }
                    <div className="hero-2-block__overlay" style={ { background: bgFilter } }></div>
                </div>

                <div className="hero-2-block__inner">
                    <InnerBlocks 
                        template={ HERO_TEMPLATE }
                    />
                </div>
            </div>
        </>
    );
}