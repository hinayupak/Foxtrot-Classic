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
        btnPrimaryText, btnPrimaryUrl, btnPrimaryNewTab,
        btnSecondaryText, btnSecondaryUrl, btnSecondaryNewTab,
        postsToShow, orderBy, order, selectedCategories, excludePosts,
        slidesPerView, autoplay, autoplayDelay, speed, showNavigation, showPagination,
        loop, disableCardHover, isPreview
    } = attributes;

    const blockProps = useBlockProps({ className: 'foxtrot-block team-carousel-block' });

    // Fetch Taxonomy Terms (team-member-categories)
    const { terms } = useSelect((select) => {
        return {
            terms: select('core').getEntityRecords('taxonomy', 'team-member-categories', { per_page: -1 })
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
                        help={__('Enter -1 to show all posts.', 'foxtrot')}
                        type="number"
                        min="-1"
                        value={postsToShow} 
                        onChange={(v) => {
                            // Allow empty string (clearing input)
                            if (v === '') {
                                setAttributes({ postsToShow: undefined });
                                return;
                            }
                            // Parse value, but DO NOT fallback to 12 here (it breaks typing negative numbers)
                            const val = parseInt(v);
                            
                            // Only update if it is a valid number
                            if (!isNaN(val)) {
                                setAttributes({ postsToShow: val });
                            }
                        }} 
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

                <PanelBody title={ __( 'Buttons', 'foxtrot' ) } initialOpen={ false }>
                    <TextControl
                        label={ __( 'Button Text', 'foxtrot' ) }
                        value={ btnPrimaryText }
                        onChange={ ( val ) => setAttributes( { btnPrimaryText: val } ) }
                    />
                    <TextControl
                        label={ __( 'Button URL', 'foxtrot' ) }
                        value={ btnPrimaryUrl }
                        onChange={ ( val ) => setAttributes( { btnPrimaryUrl: val } ) }
                    />
                    <ToggleControl
                        label={ __( 'Open in new tab', 'foxtrot' ) }
                        checked={ btnPrimaryNewTab }
                        onChange={ ( val ) => setAttributes( { btnPrimaryNewTab: val } ) }
                    />
                    <TextControl
                        label={ __( 'Button Text', 'foxtrot' ) }
                        value={ btnSecondaryText }
                        onChange={ ( val ) => setAttributes( { btnSecondaryText: val } ) }
                    />
                    <TextControl
                        label={ __( 'Button URL', 'foxtrot' ) }
                        value={ btnSecondaryUrl }
                        onChange={ ( val ) => setAttributes( { btnSecondaryUrl: val } ) }
                    />
                    <ToggleControl
                        label={ __( 'Open in new tab', 'foxtrot' ) }
                        checked={ btnSecondaryNewTab }
                        onChange={ ( val ) => setAttributes( { btnSecondaryNewTab: val } ) }
                    />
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
                    <ToggleControl label="Disable Card Hover" checked={disableCardHover} onChange={(v) => setAttributes({ disableCardHover: v })} __nextHasNoMarginBottom />
                </PanelBody>
            </InspectorControls>

            <div { ...blockProps }>
                <div className="team-carousel-block__inner">
                    <div className="row row-top">
                        <div className="col heading-col">
                            <RichText tagName="h2" className="heading" value={heading} onChange={(value) => setAttributes({ heading: value })} placeholder={__('Enter Heading...', 'foxtrot')} />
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
                                        <path d="M1 6.5H16" stroke="#F8CF48" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="#F8CF48" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row row-middle">
                        <ServerSideRender
                            block="foxtrot/team-carousel"
                            attributes={{ ...attributes, isEditorPreview: true }}
                            EmptyResponsePlaceholder={() => ( <Placeholder icon="slides" label="Team Carousel"><p>{__('No teams found.', 'foxtrot')}</p></Placeholder> )}
                            LoadingResponsePlaceholder={() => ( <Placeholder icon="slides" label="Team Carousel"><Spinner /></Placeholder> )}
                        />

                        {showNavigation && (
                            <div className="editor-slider-navigation">
                                <div className="nav-controls">
                                    <div className="swiper-button swiper-button-prev">{IconPrev}</div>
                                    <div className="swiper-button swiper-button-next">{IconNext}</div>
                                </div>
                            </div>
                        )}
                    </div>

                    {showPagination && (
                        <div className="editor-swiper-pagination">
                            <div className="dots-preview">
                                <div className="dot active"></div>
                                <div className="dot"></div>
                                <div className="dot"></div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}