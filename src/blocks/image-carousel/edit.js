import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls, MediaPlaceholder, MediaUpload, MediaUploadCheck, BlockControls } from '@wordpress/block-editor';
import { PanelBody, RangeControl, ToggleControl, ToolbarGroup, ToolbarButton, Icon, __experimentalDivider as Divider } from '@wordpress/components';
import { pencil } from '@wordpress/icons';

export default function Edit({ attributes, setAttributes }) {
    const { 
        images, 
        slidesPerView, loop, autoplay, autoplayDelay, speed, showNavigation, showPagination,
        isPreview 
    } = attributes;

    const blockProps = useBlockProps({
        className: 'foxtrot-block image-carousel-block is-editor-view'
    });

    /**
     * Update individual responsive values within the slidesPerView object
     */
    const updateSlidesPerView = (device, value) => {
        setAttributes({
            slidesPerView: {
                ...slidesPerView, // Copy existing values
                [device]: value,  // Update the specific device (mobile, tablet, etc.)
            },
        });
    };

    if (isPreview) {
        return (
            <div {...blockProps}>
                <div className="components-placeholder">
                    <Icon icon="align-wide" />
                    <p>{__('Image Carousel Preview', 'foxtrot')}</p>
                </div>
            </div>
        );
    }

    const onSelectImages = (newImages) => {
        setAttributes({ images: newImages });
    };

    const removeImage = (event, index) => {
        event.stopPropagation();
        const updatedImages = images.filter((_, i) => i !== index);
        setAttributes({ images: updatedImages });
    };

    return (
        <>
            <BlockControls>
                <ToolbarGroup>
                    <MediaUploadCheck>
                        <MediaUpload
                            onSelect={onSelectImages}
                            allowedTypes={['image']}
                            multiple
                            gallery
                            value={images.map((img) => img.id)}
                            render={({ open }) => (
                                <ToolbarButton
                                    icon={pencil}
                                    label={__('Edit Gallery', 'foxtrot')}
                                    onClick={open}
                                />
                            )}
                        />
                    </MediaUploadCheck>
                </ToolbarGroup>
            </BlockControls>

            <InspectorControls>
                <PanelBody title={__('Carousel Settings', 'foxtrot')}>
                    <ToggleControl label={__('Infinite Loop', 'foxtrot')} checked={loop} onChange={(val) => setAttributes({ loop: val })} />
                    <ToggleControl label={__('Show Navigation', 'foxtrot')} checked={showNavigation} onChange={(val) => setAttributes({ showNavigation: val })} />
                    <ToggleControl label={__('Show Pagination', 'foxtrot')} checked={showPagination} onChange={(val) => setAttributes({ showPagination: val })} />
                    <ToggleControl label={__('Enable Autoplay', 'foxtrot')} checked={autoplay} onChange={(val) => setAttributes({ autoplay: val })} />
                    {autoplay && (
                        <RangeControl label={__('Autoplay Delay (ms)', 'foxtrot')} value={autoplayDelay} onChange={(val) => setAttributes({ autoplayDelay: val })} min={1000} max={10000} step={500} />
                    )}
                    <RangeControl label={__('Animation Speed (ms)', 'foxtrot')} value={speed} onChange={(val) => setAttributes({ speed: val })} min={100} max={2000} step={100} />

                    <Divider/>

                    <RangeControl label="Mobile" value={slidesPerView.mobile} onChange={(v) => updateSlidesPerView('mobile', v)} min={1} max={3} step={0.1} />
                    <RangeControl label="Tablet" value={slidesPerView.tablet} onChange={(v) => updateSlidesPerView('tablet', v)} min={1} max={4} step={0.1} />
                    <RangeControl label="Desktop" value={slidesPerView.desktop} onChange={(v) => updateSlidesPerView('desktop', v)} min={1} max={5} step={0.1} />
                    <RangeControl label="XL" value={slidesPerView.xl} onChange={(v) => updateSlidesPerView('xl', v)} min={1} max={6} step={0.1} />
                    <RangeControl label="XXL" value={slidesPerView.xxl} onChange={(v) => updateSlidesPerView('xxl', v)} min={1} max={8} step={0.1} />
                </PanelBody>
            </InspectorControls>

            <div {...blockProps}>
                <div className='image-carousel-block__inner'>
                    {images.length === 0 ? (
                        <MediaPlaceholder
                            icon="format-gallery"
                            labels={{
                                title: __('Image Carousel', 'foxtrot'),
                                instructions: __('Select or upload images for your carousel.', 'foxtrot'),
                            }}
                            onSelect={onSelectImages}
                            accept="image/*"
                            allowedTypes={['image']}
                            multiple
                            gallery
                        />
                    ) : (
                        <MediaUpload
                            onSelect={onSelectImages}
                            allowedTypes={['image']}
                            multiple
                            gallery
                            value={images.map((img) => img.id)}
                            render={({ open }) => (
                                <div className="gallery">
                                    <ul className="image-grid" onClick={open} style={{ cursor: 'pointer' }}>
                                        {images.map((img, index) => (
                                            <li key={img.id || index} className="image-item">
                                                <img src={img.sizes?.thumbnail?.url || img.url} alt={img.alt} />
                                                <button 
                                                    className="remove-img" 
                                                    onClick={(e) => removeImage(e, index)}
                                                    aria-label={__('Remove Image', 'foxtrot')}
                                                >
                                                    &times;
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="grid-footer">
                                        <code>{__('Carousel active on front-end only.', 'foxtrot')}</code>
                                    </div>
                                </div>
                            )}
                        />
                    )}
                </div>
            </div>
        </>
    );
}