import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    RichText, 
    InnerBlocks, 
    InspectorControls,
    store as blockEditorStore 
} from '@wordpress/block-editor';
import { useSelect, useDispatch } from '@wordpress/data';
import { PanelBody, TextControl, ToggleControl, Button, Tooltip } from '@wordpress/components';
import { createBlock } from '@wordpress/blocks';
import { useEffect } from '@wordpress/element';
import blockPreviewImage from './assets/preview.jpg'; 

export default function Edit({ attributes, setAttributes, clientId }) {
    const { 
        heading, tabTitles, activeTab, 
        btnText, btnUrl, btnNewTab, 
        isPreview 
    } = attributes;

    // InnerBlocks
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
        return (
            <img 
                src={ blockPreviewImage } 
                alt={ __('Block Preview', 'foxtrot') } 
                style={{ width: '100%', height: 'auto', display: 'block' }} 
            />
        );
    }

    // --- TEMPLATE LOGIC ---

    // Helper: Formats 1 to "01"
    const formatNum = (n) => String(n).padStart(2, '0');

    // Helper: Creates one Content Group (Number + Heading + Text)
    // Structure: Group > [Group > Heading(h2)], Heading(h3), Paragraph
    const createItemGroupTemplate = (number) => {
        return ['core/group', { className: 'foxtrot-content-item' }, [
            // Number Container
            ['core/group', { className: 'number-container' }, [
                ['core/heading', { level: 2, className: 'highlighted-heading', content: formatNum(number) }]
            ]],
            // Title
            ['core/heading', { level: 3, placeholder: 'Title Heading', content: 'Heading' }],
            // Description
            ['core/paragraph', { placeholder: 'Enter description text here...', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.' }]
        ]];
    };

    // Helper: Creates a Tab Pane with X items
    const createTabPaneTemplate = (itemCount = 3) => {
        const items = [];
        for (let i = 1; i <= itemCount; i++) {
            items.push(createItemGroupTemplate(i));
        }
        return ['core/group', { className: 'foxtrot-tab-pane scroll-opacity-animation' }, items];
    };

    // Main Template: 3 Tabs, 3 items each
    const TEMPLATE = [
        createTabPaneTemplate(3),
        createTabPaneTemplate(3),
        createTabPaneTemplate(3)
    ];

    // --- HANDLERS ---

    // Add New Tab
    const handleAddTab = () => {
        // Create new tab with 1 default item (01)
        const newTabBlock = createBlock('core/group', { className: 'foxtrot-tab-pane' }, [
            createBlock('core/group', { className: 'foxtrot-content-item' }, [
                createBlock('core/group', { className: 'number-container' }, [
                    createBlock('core/heading', { level: 2, className: 'highlighted-heading', content: '01' })
                ]),
                createBlock('core/heading', { level: 3, content: 'Heading' }),
                createBlock('core/paragraph', { content: 'Lorem ipsum...' })
            ]),
        ]);
        
        insertBlock(newTabBlock, innerBlocks.length, clientId);
        setAttributes({ tabTitles: [...tabTitles, `New Tab`], activeTab: innerBlocks.length });
    };

    // Add Content Group to Active Tab
    const handleAddItemGroup = () => {
        const activeTabBlock = innerBlocks[activeTab];
        if (!activeTabBlock) return;

        // Calculate next number
        const currentCount = activeTabBlock.innerBlocks.length;
        const nextNum = formatNum(currentCount + 1);

        // Create the Item Group Block
        const newGroupBlock = createBlock('core/group', { className: 'foxtrot-content-item' }, [
            createBlock('core/group', { className: 'number-container' }, [
                createBlock('core/heading', { level: 2, className: 'highlighted-heading', content: nextNum })
            ]),
            createBlock('core/heading', { level: 3, content: 'Heading' }),
            createBlock('core/paragraph', { content: 'Add description here...' })
        ]);

        // Insert at the end of the active tab
        insertBlock(newGroupBlock, currentCount, activeTabBlock.clientId);
    };

    const updateTabTitle = (value, index) => {
        const newTitles = [...tabTitles];
        newTitles[index] = value;
        setAttributes({ tabTitles: newTitles });
    };

    const blockProps = useBlockProps({ className: 'foxtrot-block tab-pattern-1-block' });

    // CSS for Editor Visibility
    const editorStyles = `
        /* Hide inactive tabs */
        #block-${clientId} .col-right > .block-editor-inner-blocks > .block-editor-block-list__layout > [data-type="core/group"] {
            display: none !important;
        }
        /* Show active tab */
        #block-${clientId} .col-right > .block-editor-inner-blocks > .block-editor-block-list__layout > [data-type="core/group"]:nth-child(${activeTab + 1}) {
            display: block !important;
            animation: fadeIn 0.3s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    `;

    return (
        <>
            <InspectorControls>
                <PanelBody title={__('Button Settings', 'foxtrot')}>
                    <TextControl
                        label={__('Button URL', 'foxtrot')}
                        value={btnUrl}
                        onChange={(value) => setAttributes({ btnUrl: value })}
                    />
                    <ToggleControl
                        label={__('Open in new tab', 'foxtrot')}
                        checked={btnNewTab}
                        onChange={(value) => setAttributes({ btnNewTab: value })}
                        __nextHasNoMarginBottom
                    />
                </PanelBody>
            </InspectorControls>

            <div { ...blockProps }>
                <style>{editorStyles}</style>

                <div className="tab-pattern-1-block__inner">
                    
                    {/* LEFT COLUMN */}
                    <div className="col col-left">
                        <div className="row row-top">
                            <RichText
                                tagName="h2"
                                className="heading"
                                value={heading}
                                onChange={(value) => setAttributes({ heading: value })}
                                placeholder={__('Enter Heading...', 'foxtrot')}
                            />

                            <div className="tabs-navigation">
                                {innerBlocks.map((block, index) => (
                                    <div 
                                        key={block.clientId} 
                                        className={`tab-btn ${activeTab === index ? 'active' : ''}`}
                                        onClick={() => setAttributes({ activeTab: index })}
                                    >
                                        <RichText
                                            tagName="span"
                                            value={tabTitles[index] || `Tab ${index + 1}`}
                                            onChange={(value) => updateTabTitle(value, index)}
                                            placeholder="Tab Title"
                                            withoutInteractiveFormatting
                                        />
                                    </div>
                                ))}
                                
                                <Tooltip text={__('Add New Tab', 'foxtrot')}>
                                    <Button 
                                        variant="secondary" 
                                        onClick={handleAddTab}
                                        style={{ marginLeft: '20px' }}
                                        className='add-tab-btn'
                                    >
                                        {__('+ Add Tab', 'foxtrot')}
                                    </Button>
                                </Tooltip>
                            </div>
                        </div>

                        <div className="btn-container">
                            <RichText
                                tagName="span" 
                                className="wp-block-button__link"
                                value={ btnText }
                                onChange={ ( val ) => setAttributes( { btnText: val } ) }
                                placeholder={ __( 'Button Text...', 'foxtrot' ) }
                                title={ __( 'Button Text', 'foxtrot' ) }
                            />
                        </div>
                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="col col-right">
                        <InnerBlocks 
                            template={TEMPLATE} 
                            allowedBlocks={['core/group']}
                            templateLock={false} 
                            renderAppender={() => (
                                <div style={{ padding: '10px', border: '1px dashed #ccc', textAlign: 'center', borderRadius: '4px', color: '#666', background: '#f9f9f9', marginTop: '20px' }}>
                                    <Button 
                                        variant="link" 
                                        onClick={handleAddItemGroup}
                                    >
                                        {__('Add Text Group', 'foxtrot')}
                                    </Button>
                                </div>
                            )}
                        />
                    </div>

                </div>

            </div>
        </>
    );
}