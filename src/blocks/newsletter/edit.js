import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    RichText, 
    InspectorControls, 
    MediaUpload, 
    MediaUploadCheck 
} from '@wordpress/block-editor';
import { 
    PanelBody, 
    Button, 
    BaseControl, 
    TextControl,
    Placeholder
} from '@wordpress/components';
import blockPreviewImage from './assets/preview.jpg'; 

export default function Edit( { attributes, setAttributes } ) {
    const { 
        featuredImageId, featuredImageUrl,
        heading, subheading, shortcode, bottomText,
        isPreview
    } = attributes;

    if ( isPreview ) {
        return (
            <img 
                src={ blockPreviewImage } 
                alt={ __( 'Newsletter Preview', 'foxtrot' ) } 
                style={ { width: '100%', height: 'auto', display: 'block' } }
            />
        );
    }

    const onSelectImage = ( media ) => setAttributes( { featuredImageId: media.id, featuredImageUrl: media.url } );
    const onRemoveImage = () => setAttributes( { featuredImageId: 0, featuredImageUrl: '' } );

    return (
        <>
            <InspectorControls>
                <PanelBody title={ __( 'Image Settings', 'foxtrot' ) } initialOpen={ true }>
                    <BaseControl label={ __( 'Featured Image', 'foxtrot' ) }>
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={ onSelectImage }
                                allowedTypes={ [ 'image' ] }
                                value={ featuredImageId }
                                render={ ( { open } ) => (
                                    <>
                                        { featuredImageUrl ? (
                                            <>
                                                <div style={{ marginBottom: '10px' }}>
                                                    <img src={ featuredImageUrl } alt="Featured" style={{ width: '100%', borderRadius: '4px' }} />
                                                </div>
                                                <Button variant="secondary" onClick={ open } style={{ marginRight: '8px' }}>
                                                    { __( 'Replace', 'foxtrot' ) }
                                                </Button>
                                                <Button variant="link" isDestructive onClick={ onRemoveImage }>
                                                    { __( 'Remove', 'foxtrot' ) }
                                                </Button>
                                            </>
                                        ) : (
                                            <Button variant="primary" onClick={ open }>
                                                { __( 'Upload Image', 'foxtrot' ) }
                                            </Button>
                                        ) }
                                    </>
                                ) }
                            />
                        </MediaUploadCheck>
                    </BaseControl>
                </PanelBody>

                <PanelBody title={ __( 'Form Settings', 'foxtrot' ) }>
                    <TextControl
                        label={ __( 'Form Shortcode', 'foxtrot' ) }
                        help={ __( 'Paste your Gravity Forms or CF7 shortcode here. e.g. [gravityform id="1"]', 'foxtrot' ) }
                        value={ shortcode }
                        onChange={ ( val ) => setAttributes( { shortcode: val } ) }
                    />
                </PanelBody>
            </InspectorControls>

            <div { ...useBlockProps( { className: 'foxtrot-block newsletter-block' } ) }>
                <div className="newsletter-block__inner">
                    
                    {/* Left Column */}
                    <div className="col col-image">
                        { featuredImageUrl ? (
                            <img src={ featuredImageUrl } alt={ heading } className="newsletter-img" />
                        ) : (
                            <Placeholder icon="format-image" label={ __( 'Featured Image', 'foxtrot' ) }>
                                <MediaUploadCheck>
                                    <MediaUpload
                                        onSelect={ onSelectImage }
                                        allowedTypes={ [ 'image' ] }
                                        render={ ( { open } ) => (
                                            <Button variant="secondary" onClick={ open }>
                                                { __( 'Upload Image', 'foxtrot' ) }
                                            </Button>
                                        ) }
                                    />
                                </MediaUploadCheck>
                            </Placeholder>
                        ) }
                    </div>

                    {/* Right Column */}
                    <div className="col col-content">
                        <RichText
                            tagName="h2"
                            className="heading"
                            value={ heading }
                            onChange={ ( val ) => setAttributes( { heading: val } ) }
                            placeholder={ __( 'Write heading...', 'foxtrot' ) }
                        />

                        <RichText
                            tagName="div"
                            className="subheading"
                            value={ subheading }
                            onChange={ ( val ) => setAttributes( { subheading: val } ) }
                            placeholder={ __( 'Write subheading...', 'foxtrot' ) }
                        />

                        {/* Shortcode Visual Placeholder */}
                        <div className="shortcode">
                            { shortcode ? (
                                <div className="shortcode-badge">
                                    <span className="dashicons dashicons-shortcode"></span>
                                    <span>{ shortcode }</span>
                                </div>
                            ) : (
                                <div className="shortcode-empty">
                                    { __( 'Paste a shortcode in the sidebar settings.', 'foxtrot' ) }
                                </div>
                            ) }
                        </div>

                        <RichText
                            tagName="div"
                            className="newsletter-bottom-text"
                            value={ bottomText }
                            onChange={ ( val ) => setAttributes( { bottomText: val } ) }
                            placeholder={ __( 'Disclaimer text...', 'foxtrot' ) } 
                            allowedFormats={ [ 'core/bold', 'core/italic', 'core/link' ] } 
                        />
                    </div>

                </div>
            </div>
        </>
    );
}