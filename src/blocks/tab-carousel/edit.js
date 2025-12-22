import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    RichText, 
    InnerBlocks, 
    InspectorControls,
    store as blockEditorStore 
} from '@wordpress/block-editor';
import { useSelect, useDispatch } from '@wordpress/data';
import { Button, Tooltip, PanelBody, RangeControl, ToggleControl, __experimentalDivider as Divider } from '@wordpress/components';
import { createBlock } from '@wordpress/blocks';
import { useEffect } from '@wordpress/element';
import blockPreviewImage from './assets/preview.jpg'; 

// --- Icons ---
const IconPrev = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <g clipPath="url(#clip0_6614_451)">
            <path d="M22.5595 11.9999H1.44054" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10.02 3.42017L1.44046 11.9997L10.02 20.5793" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <defs>
            <clipPath id="clip0_6614_451">
                <rect width="24" height="24" fill="white" transform="matrix(-1 0 0 1 24 0)"/>
            </clipPath>
        </defs>
    </svg>
);

const IconNext = (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <g clipPath="url(#clip0_6614_455)">
            <path d="M1.44054 11.9999H22.5595" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13.98 3.42017L22.5595 11.9997L13.98 20.5793" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <defs>
            <clipPath id="clip0_6614_455">
                <rect width="24" height="24" fill="white"/>
            </clipPath>
        </defs>
    </svg>
);

export default function Edit({ attributes, setAttributes, clientId }) {
    const { 
        heading, tabTitles, activeTab, slidesPerView, isPreview,
        autoplay, autoplayDelay, speed, showNavigation, showPagination,
        loop
    } = attributes;

    // Get InnerBlocks
    const innerBlocks = useSelect((select) => 
        select(blockEditorStore).getBlocks(clientId), [clientId]
    );

    const { insertBlock } = useDispatch(blockEditorStore);

    // Sync Tab Titles
    useEffect(() => {
        if (innerBlocks.length > tabTitles.length) {
            const newTitles = [...tabTitles];
            for (let i = tabTitles.length; i < innerBlocks.length; i++) {
                newTitles.push(`Tab ${i + 1}`);
            }
            setAttributes({ tabTitles: newTitles });
        }
    }, [innerBlocks.length, tabTitles, setAttributes]);

    if ( isPreview ) {
        return <img src={blockPreviewImage} alt="Preview" style={{ width: '100%' }} />;
    }

    // TEMPLATE
    const TEMPLATE = [
        ['core/group', { className: 'foxtrot-tab-pane' }, [
            [ 'foxtrot/card', { heading: 'Card 1', text: 'Lorem ipsum dolor sit amet, consectetur adipisci elit suspendisse varius. Lorem ipsum dolor sitam, consectetur adipisci dolor elit.', linkWholeCard: false } ],
            [ 'foxtrot/card', { heading: 'Card 2', text: 'Lorem ipsum dolor sit amet, consectetur adipisci elit suspendisse varius. Lorem ipsum dolor sitam, consectetur adipisci dolor elit.', linkWholeCard: false } ],
            [ 'foxtrot/card', { heading: 'Card 3', text: 'Lorem ipsum dolor sit amet, consectetur adipisci elit suspendisse varius. Lorem ipsum dolor sitam, consectetur adipisci dolor elit.', linkWholeCard: false } ],
            [ 'foxtrot/card', { heading: 'Card 4', text: 'Lorem ipsum dolor sit amet, consectetur adipisci elit suspendisse varius. Lorem ipsum dolor sitam, consectetur adipisci dolor elit.', linkWholeCard: false } ],
            [ 'foxtrot/card', { heading: 'Card 5', text: 'Lorem ipsum dolor sit amet, consectetur adipisci elit suspendisse varius. Lorem ipsum dolor sitam, consectetur adipisci dolor elit.', linkWholeCard: false } ],
            [ 'foxtrot/card', { heading: 'Card 6', text: 'Lorem ipsum dolor sit amet, consectetur adipisci elit suspendisse varius. Lorem ipsum dolor sitam, consectetur adipisci dolor elit.', linkWholeCard: false } ],
        ]],
        ['core/group', { className: 'foxtrot-tab-pane' }, [
            [ 'foxtrot/card', { heading: 'Card 1', text: 'Lorem ipsum dolor sit amet, consectetur adipisci elit suspendisse varius. Lorem ipsum dolor sitam, consectetur adipisci dolor elit.', linkWholeCard: false } ]
        ]],
        ['core/group', { className: 'foxtrot-tab-pane' }, [
            [ 'foxtrot/card', { heading: 'Card 1', text: 'Lorem ipsum dolor sit amet, consectetur adipisci elit suspendisse varius. Lorem ipsum dolor sitam, consectetur adipisci dolor elit.', linkWholeCard: false } ]
        ]],
    ];

    // HANDLERS
    const updateSlidesPerView = (key, value) => {
        setAttributes({ slidesPerView: { ...slidesPerView, [key]: parseFloat(value) } });
    };

    const handleAddTab = () => {
        const newBlock = createBlock('core/group', { className: 'foxtrot-tab-pane' }, [
            createBlock('foxtrot/card', { heading: 'New Card', text: 'Description', linkWholeCard: false })
        ]);
        insertBlock(newBlock, innerBlocks.length, clientId);
        setAttributes({ tabTitles: [...tabTitles, `New Tab`], activeTab: innerBlocks.length });
    };

    const updateTabTitle = (value, index) => {
        const newTitles = [...tabTitles];
        newTitles[index] = value;
        setAttributes({ tabTitles: newTitles });
    };

    const blockProps = useBlockProps({ className: 'foxtrot-block tab-carousel-block' });
    const editorColumns = Math.max(1, Math.floor(slidesPerView.desktop));

    // STYLES
    const editorTabStyles = `
        /* HIDE INACTIVE TABS */
        #block-${clientId} .foxtrot-tab-content > .block-editor-inner-blocks > .block-editor-block-list__layout > .wp-block {
            display: none !important;
        }

        /* SHOW ACTIVE TAB AS GRID */
        #block-${clientId} .foxtrot-tab-content > .block-editor-inner-blocks > .block-editor-block-list__layout > .wp-block:nth-child(${activeTab + 1}) {
            display: grid !important;
            grid-template-columns: repeat(${editorColumns}, 1fr) !important; 
            gap: 20px;
            gap: 15px;
            outline: 2px dashed gray;
            outline-offset: -2px;
        }
    `;

    return (
        <>
            <InspectorControls>
                <PanelBody title={ __( 'Carousel Configuration', 'foxtrot' ) } initialOpen={ false }>
                    <RangeControl label={__('Mobile (<768px)', 'foxtrot')} value={slidesPerView.mobile} onChange={(v) => updateSlidesPerView('mobile', v)} min={1} max={3} step={0.1} />
                    <RangeControl label={__('Tablet (768px+)', 'foxtrot')} value={slidesPerView.tablet} onChange={(v) => updateSlidesPerView('tablet', v)} min={1} max={4} step={0.1} />
                    <RangeControl label={__('Desktop (1024px+)', 'foxtrot')} value={slidesPerView.desktop} onChange={(v) => updateSlidesPerView('desktop', v)} min={1} max={5} step={0.1} />
                    <RangeControl label={__('XL (1440px+)', 'foxtrot')} value={slidesPerView.xl} onChange={(v) => updateSlidesPerView('xl', v)} min={1} max={6} step={0.1} />
                    <RangeControl label={__('XXL (1600px+)', 'foxtrot')} value={slidesPerView.xxl} onChange={(v) => updateSlidesPerView('xxl', v)} min={1} max={8} step={0.1} />
                    <Divider style={{ margin: '20px 0' }} />
                    <ToggleControl label={__('Infinite Loop', 'foxtrot')} checked={loop} onChange={(v) => setAttributes({ loop: v })} help={__('Note: Loop requires at least as many slides as the "Slides Per View" setting.', 'foxtrot')} __nextHasNoMarginBottom />
                    <ToggleControl label={__('Enable Autoplay', 'foxtrot')} checked={autoplay} onChange={(v) => setAttributes({ autoplay: v })} __nextHasNoMarginBottom />
                    {autoplay && ( <div style={{ marginTop: '10px' }}> <RangeControl label={__('Autoplay Interval (ms)', 'foxtrot')} value={autoplayDelay} onChange={(v) => setAttributes({ autoplayDelay: v })} min={1000} max={10000} step={500} /> </div> )}
                    <RangeControl label={__('Animation Speed (ms)', 'foxtrot')} value={speed} onChange={(v) => setAttributes({ speed: v })} min={100} max={2000} step={100} />
                    <ToggleControl label={__('Show Arrows', 'foxtrot')} checked={showNavigation} onChange={(v) => setAttributes({ showNavigation: v })} __nextHasNoMarginBottom />
                    <ToggleControl label={__('Show Dots', 'foxtrot')} checked={showPagination} onChange={(v) => setAttributes({ showPagination: v })} __nextHasNoMarginBottom />
                </PanelBody>
            </InspectorControls>

            <div { ...blockProps }>
                <style>{editorTabStyles}</style>
                <div className="tab-carousel-block__inner">
                    
                    {/* Top: Heading */}
                    <div className='row row-top'>
                        <RichText tagName="h2" className="heading" value={heading} onChange={(value) => setAttributes({ heading: value })} placeholder={__('Enter Section Heading...', 'foxtrot')} style={{ margin: 0 }} />
                    </div>

                    {/* Middle: Tabs + Arrows (Flex row) */}
                    <div className='row row-middle'>
                        
                        {/* Tabs Left */}
                        <div className="tabs-navigation">
                            {innerBlocks.map((block, index) => (
                                <div key={block.clientId} className={`tab-btn ${activeTab === index ? 'active' : ''}`} onClick={() => setAttributes({ activeTab: index })} >
                                    <RichText tagName="span" value={tabTitles[index] || `Tab ${index + 1}`} onChange={(value) => updateTabTitle(value, index)} placeholder="Tab Title" withoutInteractiveFormatting />
                                </div>
                            ))}
                            <Tooltip text={__('Add New Tab', 'foxtrot')}>
                                <Button icon="plus" variant="secondary" className="add-tab-btn" onClick={handleAddTab} />
                            </Tooltip>
                        </div>

                        {/* Arrows Right */}
                        {showNavigation && (
                            <div className="slider-navigation">
                                <div className="swiper-button swiper-button-prev">{IconPrev}</div>
                                <div className="swiper-button swiper-button-next">{IconNext}</div>
                            </div>
                        )}
                    </div>

                    {/* Bottom: Content + Dots */}
                    <div className='row row-bottom'>
                        <div className="foxtrot-tab-content">
                            <InnerBlocks template={TEMPLATE} allowedBlocks={['core/group']} templateLock={false} renderAppender={() => ( <div style={{ textAlign: 'center', padding: '10px', color: '#999', fontSize: '12px', marginTop: '10px' }}> {__('Select a Tab above to edit its content', 'foxtrot')} </div> )} />
                        </div>
                        
                        {showPagination && (
                            <div className="foxtrot-editor-dots-preview" style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '20px', opacity: 0.6 }}>
                                <div style={{ width: 10, height: 10, background: '#000', borderRadius: '50%' }}></div>
                                <div style={{ width: 10, height: 10, background: '#ccc', borderRadius: '50%' }}></div>
                                <div style={{ width: 10, height: 10, background: '#ccc', borderRadius: '50%' }}></div>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </>
    );
}