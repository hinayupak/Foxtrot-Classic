import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    RichText, 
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
        heading, 
        btnPrimaryText, btnPrimaryUrl, btnPrimaryNewTab,
        btnSecondaryText, btnSecondaryUrl, btnSecondaryNewTab,
        videoId, videoUrl, videoFallbackImageId, videoFallbackImageUrl, openInModal,
        isPreview 
    } = attributes;

    if ( isPreview ) {
        return (
            <div { ...useBlockProps() }>
                <img src={ blockPreviewImage } alt="Preview" style={{ width: '100%', height: 'auto' }} />
            </div>
        );
    }

    const TEMPLATE = [
        ['core/columns', { className: 'row-bottom-inner', templateLock: 'all' }, [
            ['core/column', { templateLock: false }, [
                ['core/heading', { level: 4, content: 'Feature One' }],
                ['core/paragraph', { content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }]
            ]],
            ['core/column', { templateLock: false }, [
                ['core/heading', { level: 4, content: 'Feature Two' }],
                ['core/paragraph', { content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }]
            ]],
            ['core/column', { templateLock: false }, [
                ['core/heading', { level: 4, content: 'Feature Three' }],
                ['core/paragraph', { content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }]
            ]]
        ]]
    ];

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

    const blockProps = useBlockProps({
        className: 'foxtrot-block section-pattern-1-block'
    });

    return (
        <>
            <InspectorControls>
                <PanelBody title={__('Primary Button', 'foxtrot')}>
                    <TextControl label="Text" value={btnPrimaryText} onChange={(v) => setAttributes({ btnPrimaryText: v })} />
                    <TextControl label="URL" value={btnPrimaryUrl} onChange={(v) => setAttributes({ btnPrimaryUrl: v })} />
                    <ToggleControl label="New Tab" checked={btnPrimaryNewTab} onChange={(v) => setAttributes({ btnPrimaryNewTab: v })} />
                </PanelBody>
                <PanelBody title={__('Secondary Button', 'foxtrot')}>
                    <TextControl label="Text" value={btnSecondaryText} onChange={(v) => setAttributes({ btnSecondaryText: v })} />
                    <TextControl label="URL" value={btnSecondaryUrl} onChange={(v) => setAttributes({ btnSecondaryUrl: v })} />
                    <ToggleControl label="New Tab" checked={btnSecondaryNewTab} onChange={(v) => setAttributes({ btnSecondaryNewTab: v })} />
                </PanelBody>
                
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

            <div { ...blockProps }>
                <div className="section-pattern-1-block__inner">
                    
                    {/* ROW TOP */}
                    <div className="row row-top">
                        <div className="col col-left">
                            <RichText
                                tagName="h2"
                                className="heading"
                                value={heading}
                                onChange={(val) => setAttributes({ heading: val })}
                                placeholder={__('Enter Heading...', 'foxtrot')}
                            />
                        </div>
                        <div className="col col-right">
                            <div className="btn-container">
                                
                                {/* Primary Button */}
                                <div className="wp-block-button__link">
                                    <RichText
                                        tagName="span"
                                        value={btnPrimaryText}
                                        onChange={(val) => setAttributes({ btnPrimaryText: val })}
                                        placeholder="Primary Button"
                                        allowedFormats={[]} 
                                    />
                                </div>

                                {/* Secondary Button */}
                                <div className="wp-block-button__link is-style-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                                    <RichText
                                        tagName="span"
                                        value={btnSecondaryText}
                                        onChange={(val) => setAttributes({ btnSecondaryText: val })}
                                        placeholder="Secondary Button"
                                        allowedFormats={[]} 
                                    />
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none">
                                        <path d="M1 6.5H16" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ROW MIDDLE */}
                    <div className="row row-middle">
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
                                    style={{ width: '100%', height: 'auto', borderRadius: '8px', display: 'block' }}
                                />
                            </div>
                        )}
                    </div>

                    {/* ROW BOTTOM */}
                    <div className="row row-bottom">
                        <div className="block-insert-enabled"> 
                            <InnerBlocks template={TEMPLATE} templateLock={false} />
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}