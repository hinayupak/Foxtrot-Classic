import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    InspectorControls, 
    BlockControls, 
    MediaReplaceFlow, 
    MediaUpload 
} from '@wordpress/block-editor';
import { 
    PanelBody, 
    ToggleControl, 
    RangeControl, 
    SelectControl, 
    FormTokenField, 
    Spinner,
    TextareaControl,
    ToolbarButton,
    Button 
} from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import ServerSideRender from '@wordpress/server-side-render';
import blockPreviewImage from './assets/preview.jpg'; 

export default function Edit({ attributes, setAttributes }) {
    const { bgImageId, bgImageUrl, bgFilter, isPreview } = attributes;

    // --- Preview ---
    if ( isPreview ) {
        return <img src={ blockPreviewImage } alt="Preview" style={ { width: '100%', height: 'auto', display: 'block' } } />;
    }

    // --- Handlers ---
    const onSelectMedia = (media) => {
        setAttributes({ bgImageId: media.id, bgImageUrl: media.url });
    };
    
    const onRemoveMedia = () => {
        setAttributes({ bgImageId: null, bgImageUrl: '' });
    };

    // --- Taxonomy Data ---
    const { terms, hasResolved } = useSelect((select) => {
        return {
            terms: select('core').getEntityRecords('taxonomy', 'testimonial-categories', { per_page: -1 }),
            hasResolved: select('core').hasFinishedResolution('getEntityRecords', ['taxonomy', 'testimonial-categories', { per_page: -1 }]),
        };
    }, []);

    const termNames = terms?.map((term) => term.name) || [];
    const onCategoryChange = (selectedNames) => {
        const selectedIds = selectedNames.map((name) => terms.find((term) => term.name === name)?.id).filter(Boolean);
        setAttributes({ selectedCategories: selectedIds });
    };
    const selectedTermNames = attributes.selectedCategories.map((id) => terms?.find((term) => term.id === id)?.name).filter(Boolean);

    // --- BLOCK PROPS FIX ---
    const blockProps = useBlockProps();
    
    // Destructure style out so we can clean it
    const { style: originalStyle, ...restProps } = blockProps;

    // We must manually override ALL specific padding directions to 0
    const cleanContainerStyle = {
        ...originalStyle,
        padding: 0,
        paddingTop: 0,
        paddingBottom: 0,
        paddingLeft: 0,
        paddingRight: 0,
        margin: 0,
        border: 'none',
        background: 'transparent',
    };

    return (
        <>
            <BlockControls>
                { bgImageId ? (
                    <MediaReplaceFlow
                        mediaId={bgImageId}
                        mediaURL={bgImageUrl}
                        allowedTypes={['image']}
                        accept="image/*"
                        onSelect={onSelectMedia}
                        name={__('Replace Background', 'foxtrot')}
                    />
                ) : (
                    <MediaUpload
                        onSelect={onSelectMedia}
                        allowedTypes={['image']}
                        value={bgImageId}
                        render={({ open }) => (
                            <ToolbarButton 
                                onClick={open} 
                                icon="format-image" 
                                label={__('Add Background Image', 'foxtrot')} 
                            />
                        )}
                    />
                )}
            </BlockControls>

            <InspectorControls>
                <PanelBody title={__('Visual Settings', 'foxtrot')} initialOpen={true}>
                    { !bgImageId && (
                         <MediaUpload
                            onSelect={onSelectMedia}
                            allowedTypes={['image']}
                            value={bgImageId}
                            render={({ open }) => (
                                <Button 
                                    variant="secondary" 
                                    onClick={open}
                                    style={{ width: '100%', marginBottom: '10px' }}
                                >
                                    {__('Upload Background Image', 'foxtrot')}
                                </Button>
                            )}
                        />
                    )}
                    <TextareaControl
                        label={__('Background Filter (CSS)', 'foxtrot')}
                        value={bgFilter}
                        onChange={(value) => setAttributes({ bgFilter: value })}
                    />
                    { bgImageId && (
                        <Button onClick={onRemoveMedia} isDestructive variant="link" style={{marginTop: '10px'}}>
                            {__('Remove Background Image', 'foxtrot')}
                        </Button>
                    )}
                </PanelBody>

                <PanelBody title={__('Content Settings', 'foxtrot')} initialOpen={false}>
                    <RangeControl label={__('Number of Testimonials', 'foxtrot')} value={attributes.postsToShow} onChange={(v) => setAttributes({ postsToShow: v })} min={1} max={12} />
                    {!hasResolved ? <Spinner /> : (
                        <FormTokenField label={__('Filter by Category', 'foxtrot')} value={selectedTermNames} suggestions={termNames} onChange={onCategoryChange} __nextHasNoMarginBottom />
                    )}
                    <SelectControl 
                        label={__('Order By', 'foxtrot')} value={attributes.orderBy} onChange={(v) => setAttributes({ orderBy: v })}
                        options={[{ label: 'Newest', value: 'date' }, { label: 'Oldest', value: 'ID' }, { label: 'Random', value: 'rand' }]}
                    />
                </PanelBody>

                <PanelBody title={__('Slider Configuration', 'foxtrot')} initialOpen={false}>
                    <ToggleControl label="Autoplay" checked={attributes.autoplay} onChange={(v) => setAttributes({ autoplay: v })} />
                    {attributes.autoplay && <RangeControl label="Autoplay Interval (ms)" value={attributes.autoplayDelay} onChange={(v) => setAttributes({ autoplayDelay: v })} min={1000} max={10000} step={500} />}
                    <RangeControl label="Transition Speed (ms)" value={attributes.speed} onChange={(v) => setAttributes({ speed: v })} min={100} max={2000} step={100} />
                    <ToggleControl label="Show Arrows" checked={attributes.showNavigation} onChange={(v) => setAttributes({ showNavigation: v })} />
                    <ToggleControl label="Show Dots" checked={attributes.showPagination} onChange={(v) => setAttributes({ showPagination: v })} />
                </PanelBody>
            </InspectorControls>

            <section {...restProps} style={cleanContainerStyle}>
                <ServerSideRender
                    block="foxtrot/featured-testimonial-slider"
                    attributes={attributes}
                    LoadingResponsePlaceholder={() => <div style={{padding:'40px', textAlign:'center'}}><Spinner /></div>}
                />
            </section>
        </>
    );
}