import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls, RichText } from '@wordpress/block-editor';
import { PanelBody, RangeControl, ToggleControl, TextControl, SelectControl, FormTokenField, __experimentalDivider as Divider, Placeholder, Spinner } from '@wordpress/components';
import { useSelect } from '@wordpress/data'; // Required for fetching categories
import ServerSideRender from '@wordpress/server-side-render';
import blockPreviewImage from './assets/preview.jpg'; 

// --- Icons ---
const IconPrev = <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22.5 12H1.5M10 3.5L1.5 12L10 20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IconNext = <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.5 12H22.5M14 3.5L22.5 12L14 20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;

export default function Edit({ attributes, setAttributes }) {
    const { 
        heading, 
        postsToShow, orderBy, order, selectedCategories, excludePosts,
        slidesPerView, autoplay, autoplayDelay, speed, showNavigation, showPagination,
        loop, isPreview
    } = attributes;

    const blockProps = useBlockProps({ className: 'foxtrot-block testimonial-carousel-block' });

    // Fetch Taxonomy Terms (testimonial-categories)
    const { terms } = useSelect((select) => {
        return {
            terms: select('core').getEntityRecords('taxonomy', 'testimonial-categories', { per_page: -1 })
        };
    }, []);

    // Convert Term IDs to Names (for FormTokenField display)
    const getCategoryNames = () => {
        if (!terms || !selectedCategories) return [];
        return terms
            .filter((term) => selectedCategories.includes(term.id))
            .map((term) => term.name);
    };

    // Convert Names back to IDs (for saving)
    const updateSelectedCategories = (tokens) => {
        const newSelectedCategories = [];
        tokens.forEach((token) => {
            const term = terms.find((t) => t.name === token);
            if (term) newSelectedCategories.push(term.id);
        });
        setAttributes({ selectedCategories: newSelectedCategories });
    };

    const updateSlidesPerView = (key, value) => {
        setAttributes({ slidesPerView: { ...slidesPerView, [key]: parseFloat(value) } });
    };

    if ( isPreview ) {
        return <img src={ blockPreviewImage } alt={ __('Preview') } style={{ width: '100%', display: 'block' }} />;
    }

    return (
        <>
            <InspectorControls>
                <PanelBody title={ __( 'Query Settings', 'foxtrot' ) } initialOpen={ true }>
                    <p className="foxtrot-panel-label">{__('Filtering', 'foxtrot')}</p>
                    
                    <TextControl 
                        label={__('Number of Posts', 'foxtrot')} 
                        type="number" 
                        value={postsToShow} 
                        onChange={(v) => setAttributes({ postsToShow: parseInt(v) || 12 })} 
                    />

                    {/* Taxonomy Filter */}
                    <div style={{ marginBottom: '16px' }}>
                        <p style={{marginBottom: '8px'}}>{__('Filter by Category', 'foxtrot')}</p>
                        {terms ? (
                            <FormTokenField
                                value={getCategoryNames()}
                                suggestions={terms.map((t) => t.name)}
                                onChange={updateSelectedCategories}
                                label={__('Start typing category name...', 'foxtrot')}
                                __nextHasNoMarginBottom
                            />
                        ) : (
                            <Spinner />
                        )}
                    </div>

                    <TextControl
                        label={__('Exclude Posts (IDs)', 'foxtrot')}
                        help={__('Comma separated IDs (e.g. 10, 24)', 'foxtrot')}
                        value={excludePosts}
                        onChange={(v) => setAttributes({ excludePosts: v })}
                    />

                    <Divider />

                    <p className="foxtrot-panel-label">{__('Sorting', 'foxtrot')}</p>
                    <SelectControl
                        label={__('Order By', 'foxtrot')}
                        value={orderBy}
                        options={[
                            { label: 'Date (Newest First)', value: 'date' },
                            { label: 'Title (A-Z)', value: 'title' },
                            { label: 'Menu Order', value: 'menu_order' },
                            { label: 'Random', value: 'rand' },
                        ]}
                        onChange={(v) => setAttributes({ orderBy: v })}
                        __nextHasNoMarginBottom
                    />
                    
                    {orderBy !== 'rand' && (
                        <SelectControl
                            label={__('Order', 'foxtrot')}
                            value={order}
                            options={[
                                { label: 'Descending (DESC)', value: 'DESC' },
                                { label: 'Ascending (ASC)', value: 'ASC' },
                            ]}
                            onChange={(v) => setAttributes({ order: v })}
                            __nextHasNoMarginBottom
                        />
                    )}
                </PanelBody>

                <PanelBody title={ __( 'Carousel Layout', 'foxtrot' ) } initialOpen={ false }>
                    <RangeControl label="Mobile" value={slidesPerView.mobile} onChange={(v) => updateSlidesPerView('mobile', v)} min={1} max={3} step={0.1} />
                    <RangeControl label="Tablet" value={slidesPerView.tablet} onChange={(v) => updateSlidesPerView('tablet', v)} min={1} max={4} step={0.1} />
                    <RangeControl label="Desktop" value={slidesPerView.desktop} onChange={(v) => updateSlidesPerView('desktop', v)} min={1} max={5} step={0.1} />
                    <RangeControl label="XL" value={slidesPerView.xl} onChange={(v) => updateSlidesPerView('xl', v)} min={1} max={6} step={0.1} />
                    <RangeControl label="XXL" value={slidesPerView.xxl} onChange={(v) => updateSlidesPerView('xxl', v)} min={1} max={8} step={0.1} />
                    
                    <Divider />
                    
                    <ToggleControl label="Infinite Loop" checked={loop} onChange={(v) => setAttributes({ loop: v })} __nextHasNoMarginBottom />
                    <ToggleControl label="Enable Autoplay" checked={autoplay} onChange={(v) => setAttributes({ autoplay: v })} __nextHasNoMarginBottom />
                    {autoplay && <RangeControl label="Delay (ms)" value={autoplayDelay} onChange={(v) => setAttributes({ autoplayDelay: v })} min={1000} max={10000} step={500} />}
                    <ToggleControl label="Show Arrows" checked={showNavigation} onChange={(v) => setAttributes({ showNavigation: v })} __nextHasNoMarginBottom />
                    <ToggleControl label="Show Dots" checked={showPagination} onChange={(v) => setAttributes({ showPagination: v })} __nextHasNoMarginBottom />
                </PanelBody>
            </InspectorControls>

            <div { ...blockProps }>
                <div className="testimonial-carousel-block__inner">
                    <div className="row row-top">
                        <div className="col heading-col">
                            <RichText tagName="h2" className="heading" value={heading} onChange={(value) => setAttributes({ heading: value })} placeholder={__('Enter Heading...', 'foxtrot')} />
                        </div>
                        {showNavigation && (
                            <div className="col nav-col">
                                <div className="slider-navigation">
                                    <div className="nav-controls">
                                        <div className="swiper-button swiper-button-prev">{IconPrev}</div>
                                        <div className="swiper-button swiper-button-next">{IconNext}</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="row row-middle">
                        <ServerSideRender
                            block="foxtrot/testimonial-carousel"
                            attributes={{ ...attributes, isEditorPreview: true }}
                            EmptyResponsePlaceholder={() => ( <Placeholder icon="slides" label="Testimonial Carousel"><p>{__('No testimonials found.', 'foxtrot')}</p></Placeholder> )}
                            LoadingResponsePlaceholder={() => ( <Placeholder icon="slides" label="Testimonial Carousel"><Spinner /></Placeholder> )}
                        />
                    </div>

                    {showPagination && (
                        <div className="editor-swiper-pagination">
                            <div className="dots-preview"><div className="dot active"></div><div className="dot"></div><div className="dot"></div></div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}