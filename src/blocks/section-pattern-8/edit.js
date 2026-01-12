import { __ } from '@wordpress/i18n';
import { 
    useBlockProps,
    InnerBlocks, 
    InspectorControls,
    MediaPlaceholder,
    BlockControls,
    MediaReplaceFlow
} from '@wordpress/block-editor';
import { PanelBody, ToggleControl, TextControl, ToolbarButton, Button } from '@wordpress/components';
import { isBlobURL } from '@wordpress/blob';
import blockPreviewImage from './assets/preview.jpg';

export default function Edit({ attributes, setAttributes }) {
    const { 
        videoId, videoUrl, videoFallbackImageId, videoFallbackImageUrl, openInModal, 
        isPreview
    } = attributes;

    if ( isPreview ) {
        return <img src={ blockPreviewImage } alt={ __( 'Preview', 'foxtrot' ) } />;
    }

    const arrowIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none"><path d="M1 6.5H16" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>`;

    const COLUMN_1_TEMPLATE = [
        ['core/group', { className: 'top-texts' }, [
            ['core/heading', { 
                level: 2, 
                placeholder: 'Enter Heading...', 
                content: 'Watch this video Before Our call' 
            }],
            ['core/paragraph', { 
                placeholder: 'Enter description text here...', 
                content: 'Lorem ipsum dolor sit amet consectetur. Tempor adipiscing id hac leo sed facilisis neque netus. Mi ut vel morbi nisl. Gravida vitae neque et in.' 
            }],
        ]],

        [ 'core/buttons', { className: 'visible-desktop buttons' }, [
            [ 'core/button', { text: 'See our work', placeholder: 'Primary Button', className: 'is-style-fill' } ],
            [ 'core/button',
                {
                    text: 'Back to home' + arrowIcon,
                    placeholder: 'Secondary Button',
                    className: 'is-style-outline',
                    style: { border: { width: '0px' }, color: { text: '#222' } },
                },
            ],
        ], ],
    ];

    const blockProps = useBlockProps({
        className: 'foxtrot-block section-pattern-8-block'
    });

    // --- VIDEO HANDLERS ---
    const onSelectVideo = (media) => {
        if (!media || !media.url) return;
        setAttributes({ videoId: media.id, videoUrl: media.url });
    };

    const onSelectVideoUrl = (newUrl) => {
        setAttributes({ videoId: undefined, videoUrl: newUrl });
    };

    const onSelectPoster = (media) => {
        if (!media || !media.url) return;
        setAttributes({ videoFallbackImageId: media.id, videoFallbackImageUrl: media.url });
    };

    const removeVideo = () => {
        setAttributes({ videoId: undefined, videoUrl: '' });
    };

    return (
        <div {...blockProps}>
            <InspectorControls>
                <PanelBody title={__('Media Settings', 'foxtrot')}>
                    <ToggleControl
                        label={__('Open Video in Lightbox', 'foxtrot')}
                        checked={openInModal}
                        onChange={(value) => setAttributes({ openInModal: value })}
                        help={__('If enabled, clicking the video will open a popup modal.', 'foxtrot')}
                    />
                    <TextControl 
                        label={__('Video URL (Local, YouTube, Vimeo)', 'foxtrot')}
                        value={videoUrl || ''}
                        onChange={onSelectVideoUrl}
                        help="Leave empty to use the Poster Image only."
                    />
                    { videoUrl && (
                        <Button isDestructive variant="link" onClick={removeVideo}>Remove Video</Button>
                    )}
                    <hr />
                    <MediaPlaceholder
                        labels={{ title: 'Poster / Fallback Image' }}
                        onSelect={onSelectPoster}
                        accept="image/*"
                        allowedTypes={['image']}
                        disableMediaButtons={!!videoFallbackImageUrl}
                    />
                    { videoFallbackImageUrl && (
                        <div style={{ marginTop: '10px' }}>
                            <img src={videoFallbackImageUrl} alt="Poster" style={{ maxWidth: '100%' }} />
                            <ToolbarButton onClick={() => setAttributes({ videoFallbackImageId: null, videoFallbackImageUrl: '' })}>
                                Remove Image
                            </ToolbarButton>
                        </div>
                    )}
                </PanelBody>
            </InspectorControls>

            { videoUrl && (
                <BlockControls>
                    <MediaReplaceFlow
                        mediaId={videoId}
                        mediaURL={videoUrl}
                        allowedTypes={['video']}
                        accept="video/*"
                        onSelect={onSelectVideo}
                        onSelectURL={onSelectVideoUrl}
                        name={__('Replace Video', 'foxtrot')}
                    />
                </BlockControls>
            )}

            <div className="section-pattern-8-block__inner">
                <div className="wp-block-columns">
                    
                    {/* Column 1: Standard WP Blocks */}
                    <div className="wp-block-column">
                        <InnerBlocks
                            template={COLUMN_1_TEMPLATE}
                            templateLock={false} 
                        />
                    </div>

                    {/* Column 2: Custom Attribute Field */}
                    <div className="wp-block-column">
                        { !videoUrl && !videoFallbackImageUrl && (
                            <MediaPlaceholder
                                icon="format-video"
                                labels={{ title: __('Select Video or Image', 'foxtrot'), instructions: 'Upload a video, paste a YouTube link, or upload an image.' }}
                                onSelect={onSelectVideo}
                                onSelectURL={onSelectVideoUrl}
                                accept="video/*"
                                allowedTypes={['video']}
                            />
                        )}

                        { videoUrl && (
                            <div className="foxtrot-video-wrapper">
                                { (videoId || isBlobURL(videoUrl)) ? (
                                    <video 
                                        src={videoUrl} 
                                        controls 
                                        poster={videoFallbackImageUrl}
                                        className="foxtrot-video"
                                        style={{ width: '100%' }}
                                    />
                                ) : (
                                    <div className="external-video-preview" style={{ padding: '20px', background: '#f0f0f0', textAlign: 'center' }}>
                                        <p><strong>External Video Active:</strong></p>
                                        <p style={{ wordBreak: 'break-all' }}>{videoUrl}</p>
                                        { videoFallbackImageUrl && <img src={videoFallbackImageUrl} alt="Poster" style={{ height: '100px', objectFit: 'cover' }} /> }
                                    </div>
                                )}
                            </div>
                        )}

                        { !videoUrl && videoFallbackImageUrl && (
                            <div className="foxtrot-image-only">
                                <img 
                                    src={videoFallbackImageUrl} 
                                    alt="Fallback" 
                                    style={{ width: '100%', height: 'auto', display: 'block' }}
                                />
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}