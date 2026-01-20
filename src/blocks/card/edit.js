import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, InspectorControls, MediaUpload, MediaUploadCheck, 
    RichText, BlockControls
} from '@wordpress/block-editor';
import { 
    PanelBody, Button, TextControl, ToggleControl, 
    ToolbarButton, BaseControl 
} from '@wordpress/components';
import { useSelect } from '@wordpress/data';

// IMPORT THE PREVIEW IMAGE
import blockPreviewImage from './assets/preview.png'; 

export default function Edit( { attributes, setAttributes, context } ) {
    const { 
        bgImageId, bgImageUrl, heading, text, btnText, btnUrl, btnNewTab, 
        useDynamicContent, fallbackImageId, fallbackImageUrl, linkWholeCard,
        isPreview // Get isPreview attribute
    } = attributes;

    // PREVIEW LOGIC (Must be here)
    // This renders when you hover over the block in the inserter menu
    if ( isPreview ) {
        return (
            <img 
                src={ blockPreviewImage } 
                alt={ __( 'Block Preview', 'foxtrot' ) } 
                style={ { width: '100%', height: 'auto', display: 'block' } }
            />
        );
    }

    const { postId, postType } = context;

    // --- Dynamic Data Logic ---
    const { dynamicPost } = useSelect( ( select ) => {
        if ( ! useDynamicContent || ! postId ) return { dynamicPost: null };
        const { getEntityRecord, getMedia } = select( 'core' );
        const post = getEntityRecord( 'postType', postType || 'post', postId );
        const mediaId = post?.featured_media;
        const media = mediaId ? getMedia( mediaId ) : null;

        return {
            dynamicPost: {
                title: post?.title?.rendered || __( '(No Title)', 'foxtrot' ),
                excerpt: post?.excerpt?.rendered || __( '(No Excerpt)', 'foxtrot' ),
                imageUrl: media?.source_url || null 
            }
        };
    }, [ useDynamicContent, postId, postType ] );

    // --- Image Logic ---
    let finalImageUrl = bgImageUrl;
    if ( useDynamicContent ) {
        finalImageUrl = dynamicPost?.imageUrl || fallbackImageUrl || null;
    }

    // --- Handlers ---
    const onSelectManualImage = ( media ) => setAttributes( { bgImageId: media.id, bgImageUrl: media.url } );
    const onSelectFallbackImage = ( media ) => setAttributes( { fallbackImageId: media.id, fallbackImageUrl: media.url } );

    return (
        <>
            { ! useDynamicContent && (
                <BlockControls>
                    <MediaUploadCheck>
                        <MediaUpload
                            onSelect={ onSelectManualImage }
                            allowedTypes={ ['image'] }
                            value={ bgImageId }
                            render={ ( { open } ) => (
                                <ToolbarButton onClick={ open } icon="format-image" label="Change Image" />
                            ) }
                        />
                    </MediaUploadCheck>
                </BlockControls>
            )}

            <InspectorControls>
                <PanelBody title={ __( 'Card Settings', 'foxtrot' ) }>
                    <ToggleControl
                        label={ __( 'Link Whole Card', 'foxtrot' ) }
                        checked={ linkWholeCard }
                        onChange={ ( value ) => setAttributes( { linkWholeCard: value } ) }
                    />

                    <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #ddd' }}>
                        <ToggleControl
                            label={ __( 'Populate from Post Data', 'foxtrot' ) }
                            help={ __( 'Use inside Query Loop.', 'foxtrot' ) }
                            checked={ useDynamicContent }
                            onChange={ ( value ) => setAttributes( { useDynamicContent: value } ) }
                        />
                    </div>

                    { useDynamicContent && (
                        <div className="components-base-control" style={{ marginTop: '10px' }}>
                            <BaseControl label={ __( 'Fallback Image', 'foxtrot' ) }>
                                <MediaUploadCheck>
                                    <MediaUpload
                                        onSelect={ onSelectFallbackImage }
                                        allowedTypes={ ['image'] }
                                        value={ fallbackImageId }
                                        render={ ( { open } ) => (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                                { fallbackImageUrl && <img src={fallbackImageUrl} alt="fallback" style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '4px' }}/> }
                                                <Button variant="secondary" onClick={ open }>
                                                    { fallbackImageUrl ? 'Replace' : 'Upload Fallback' }
                                                </Button>
                                            </div>
                                        ) }
                                    />
                                </MediaUploadCheck>
                            </BaseControl>
                        </div>
                    )}
                </PanelBody>

                { ! useDynamicContent && (
                    <PanelBody title="Manual Content">
                        <TextControl
                            label="Button URL"
                            value={ btnUrl }
                            onChange={ ( value ) => setAttributes( { btnUrl: value } ) }
                        />
                        <ToggleControl
                            label="Open in new tab"
                            checked={ btnNewTab }
                            onChange={ ( value ) => setAttributes( { btnNewTab: value } ) }
                        />
                         <MediaUploadCheck>
                            <MediaUpload
                                onSelect={ onSelectManualImage }
                                render={({ open }) => <Button variant="secondary" onClick={open} style={{marginTop:'10px'}}>Upload Background</Button>}
                            />
                        </MediaUploadCheck>
                    </PanelBody>
                )}
            </InspectorControls>

            <div { ...useBlockProps( { className: `foxtrot-block card-block is-overlay-style ${ useDynamicContent ? 'is-dynamic' : '' }` } ) }>
                <div className='floating-btn'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <g clip-path="url(#clip0_6614_4164)">
                            <path d="M1.40039 12.5999L12.6004 1.3999" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M3.5 1.3999H12.6V10.4999" stroke="#222222" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </g>
                        <defs>
                            <clipPath id="clip0_6614_4164">
                                <rect width="14" height="14" fill="white"/>
                            </clipPath>
                        </defs>
                    </svg>
                </div>
                
                { useDynamicContent && <div className="dynamic-badge">DYNAMIC</div> }

                <div className="card-block__bg" style={{ backgroundColor: '#1a1a1a' }}> 
                    { finalImageUrl ? (
                        <img src={ finalImageUrl } alt="Background" />
                    ) : (
                        <div className="placeholder-bg" style={{ width: '100%', height: '100%', background: '#1a1a1a' }} />
                    )}
                    <div className="card-block__overlay"></div>
                </div>

                <div className="card-block__inner">
                    { useDynamicContent ? (
                         <>
                            <h3 className="heading" dangerouslySetInnerHTML={{ __html: dynamicPost?.title || 'Post Title' }} />
                            <div className="text" dangerouslySetInnerHTML={{ __html: dynamicPost?.excerpt || 'Excerpt...' }} />
                         </>
                    ) : (
                        <>
                            <RichText tagName="h3" className="heading" value={ heading } onChange={ ( val ) => setAttributes( { heading: val } ) } placeholder="Heading..." />
                            <RichText tagName="div" className="text" value={ text } onChange={ ( val ) => setAttributes( { text: val } ) } placeholder="Description..." />
                        </>
                    )}

                    <div className="btn-container">
                        <RichText 
                            tagName="span" 
                            className="wp-block-button__link is-style-outline" 
                            value={ btnText } 
                            onChange={ ( val ) => setAttributes( { btnText: val } ) } 
                            placeholder="Button Label"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}