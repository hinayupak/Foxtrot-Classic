import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { 
    PanelBody, 
    RangeControl, 
    ToggleControl, 
    SelectControl, 
    FormTokenField, 
    Spinner,
    Placeholder 
} from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import blockPreviewImage from './assets/preview.jpg'; 

export default function Edit({ attributes, setAttributes }) {
    const { 
        postsToShow, 
        selectedCategories, 
        orderBy, 
        autoplay, 
        autoplayDelay, 
        speed, 
        showNavigation, 
        showPagination,
        loop,
        isPreview
    } = attributes;

    // 1. Block Preview Mode
    if ( isPreview ) {
        return (
            <div { ...useBlockProps() }>
                <img 
                    src={ blockPreviewImage } 
                    alt={ __('Block Preview', 'foxtrot') } 
                    style={{ width: '100%', height: 'auto', display: 'block' }} 
                />
            </div>
        );
    }

    const blockProps = useBlockProps({
        className: 'foxtrot-block case-study-slider-block'
    });

    // 2. Fetch Categories (Requested Format)
    const { terms, hasResolved } = useSelect((select) => {
        return {
            terms: select('core').getEntityRecords('taxonomy', 'case-study-categories', { per_page: -1 }),
            hasResolved: select('core').hasFinishedResolution('getEntityRecords', ['taxonomy', 'case-study-categories', { per_page: -1 }]),
        };
    }, []);

    const termNames = terms?.map((term) => term.name) || [];

    const onCategoryChange = (selectedNames) => {
        const selectedIds = selectedNames
            .map((name) => terms.find((term) => term.name === name)?.id)
            .filter(Boolean);
        setAttributes({ selectedCategories: selectedIds });
    };

    const selectedTermNames = selectedCategories
        .map((id) => terms?.find((term) => term.id === id)?.name)
        .filter(Boolean);

    // 3. Fetch Posts for Preview
    const posts = useSelect((select) => {
        const query = {
            per_page: postsToShow,
            orderby: orderBy,
            order: 'desc',
        };
        if (selectedCategories?.length) {
            query['case-study-categories'] = selectedCategories;
        }
        return select('core').getEntityRecords('postType', 'case-studies', query);
    }, [postsToShow, orderBy, selectedCategories]);

    return (
        <div {...blockProps}>
            <InspectorControls>
                <PanelBody title={__('Content Settings', 'foxtrot')} initialOpen={true}>
                    <RangeControl 
                        label={__('Number of Case Studies', 'foxtrot')} 
                        value={postsToShow} 
                        onChange={(v) => setAttributes({ postsToShow: v })} 
                        min={1} max={12} 
                    />
                    {!hasResolved ? (
                        <Spinner />
                    ) : (
                        <FormTokenField 
                            label={__('Filter by Category', 'foxtrot')} 
                            value={selectedTermNames} 
                            suggestions={termNames} 
                            onChange={onCategoryChange} 
                            __nextHasNoMarginBottom 
                        />
                    )}
                    <SelectControl 
                        label={__('Order By', 'foxtrot')} 
                        value={orderBy} 
                        onChange={(v) => setAttributes({ orderBy: v })}
                        options={[
                            { label: 'Newest', value: 'date' }, 
                            { label: 'Oldest', value: 'ID' }, 
                            { label: 'Title', value: 'title' }
                        ]}
                    />
                </PanelBody>

                <PanelBody title={__('Slider Configuration', 'foxtrot')} initialOpen={false}>
                    <ToggleControl label="Autoplay" checked={autoplay} onChange={(v) => setAttributes({ autoplay: v })} />
                    {autoplay && <RangeControl label="Interval (ms)" value={autoplayDelay} onChange={(v) => setAttributes({ autoplayDelay: v })} min={1000} max={10000} step={500} />}
                    <RangeControl label="Speed (ms)" value={speed} onChange={(v) => setAttributes({ speed: v })} min={100} max={2000} step={100} />
                    <ToggleControl label="Infinite Loop" checked={loop} onChange={(v) => setAttributes({ loop: v })} />
                    <ToggleControl label="Show Navigation" checked={showNavigation} onChange={(v) => setAttributes({ showNavigation: v })} />
                    <ToggleControl label="Show Numeric Pagination" checked={showPagination} onChange={(v) => setAttributes({ showPagination: v })} />
                </PanelBody>
            </InspectorControls>

            <div className="case-study-slider-editor-preview">
                {!posts ? <Spinner /> : (
                    <div className="mock-slider">
                        <p style={{textAlign:'center', fontSize: '12px', color: '#666'}}>{__('Case Study Slider Preview', 'foxtrot')}</p>
                        {posts.length > 0 && (
                            <div className="mock-slide" style={{ backgroundImage: `url(${posts[0].featured_media_src_url})` }}>
                                <div className="mock-content">
                                    <h3>{posts[0].title.rendered}</h3>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}