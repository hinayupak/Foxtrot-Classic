import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { PanelBody, RangeControl, ToggleControl, TextControl, SelectControl, FormTokenField, __experimentalDivider as Divider, Placeholder, Spinner } from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import ServerSideRender from '@wordpress/server-side-render';
import blockPreviewImage from './assets/preview.jpg'; 

export default function Edit({ attributes, setAttributes }) {
    const { 
        postsToShow, orderBy, order, selectedCategories, excludePosts,
        loop, autoplay, autoplayDelay, speed,
        isPreview
     } = attributes;

    // --- Preview ---
    if ( isPreview ) {
        return <img src={ blockPreviewImage } alt="Preview" style={ { width: '100%', height: 'auto', display: 'block' } } />;
    }

    // Fetch Taxonomy Terms (case-study-categories)
    const { terms } = useSelect((select) => {
        return {
            terms: select('core').getEntityRecords('taxonomy', 'case-study-categories', { per_page: -1 })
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

    // --- BLOCK PROPS FIX ---
    const blockProps = useBlockProps( {
		className: 'foxtrot-block case-study-slider-block',
	});

    return (
        <>

            <InspectorControls>
                <PanelBody title={ __( 'Query Settings', 'foxtrot' ) } initialOpen={ true }>
                    <p className="foxtrot-panel-label">{__('Filtering', 'foxtrot')}</p>
                    
                    <TextControl 
                        label={__('Number of Posts', 'foxtrot')} 
                        type="number" 
                        value={postsToShow} 
                        onChange={(v) => setAttributes({ postsToShow: parseInt(v) || 6 })} 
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
                            { label: 'Date', value: 'date' },
                            { label: 'Title', value: 'title' },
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
                                { label: 'Descending', value: 'DESC' },
                                { label: 'Ascending', value: 'ASC' },
                            ]}
                            onChange={(v) => setAttributes({ order: v })}
                            __nextHasNoMarginBottom
                        />
                    )}
                </PanelBody>

                <PanelBody title={ __( 'Slider Layout', 'foxtrot' ) } initialOpen={ false }>
                    <ToggleControl label="Infinite Loop" checked={loop} onChange={(v) => setAttributes({ loop: v })} __nextHasNoMarginBottom />
                    <ToggleControl label="Enable Autoplay" checked={autoplay} onChange={(v) => setAttributes({ autoplay: v })} __nextHasNoMarginBottom />
                    {autoplay && <RangeControl label="Delay (ms)" value={autoplayDelay} onChange={(v) => setAttributes({ autoplayDelay: v })} min={1000} max={10000} step={500} />}
                    <TextControl label={__('Animation Speed', 'foxtrot')} value={speed} onChange={(v) => setAttributes({ speed: v })} />
                </PanelBody>
            </InspectorControls>

            <div { ...blockProps }>
                <div className="case-study-slider-block__inner">

                    <div className="row row-middle">
                        <ServerSideRender
                            block="foxtrot/case-study-slider"
                            attributes={{ ...attributes }}
                            EmptyResponsePlaceholder={() => ( <Placeholder icon="slides" label="Case Study Slider"><p>{__('No Case Study found.', 'foxtrot')}</p></Placeholder> )}
                            LoadingResponsePlaceholder={() => ( <Placeholder icon="slides" label="Case Study Slider"><Spinner /></Placeholder> )}
                        />
                    </div>

                </div>
            </div>

        </>
    );
}