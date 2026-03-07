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
import { close } from '@wordpress/icons'; // Import close icon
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

    const { insertBlock, removeBlock } = useDispatch(blockEditorStore);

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

    const formatNum = (n) => String(n).padStart(2, '0');

    const createItemGroupTemplate = (number) => {
        return ['core/group', { className: 'foxtrot-content-item' }, [
            ['core/group', { className: 'number-container' }, [
                ['core/heading', { level: 3, className: 'highlighted-heading', style: { color: { text: '#F8CF48' } }, content: formatNum(number) }]
            ]],
            ['core/heading', { level: 4, placeholder: 'Title Heading', content: 'Heading' }],
            ['core/paragraph', { placeholder: 'Enter description text here...', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.' }]
        ]];
    };

    const createTabPaneTemplate = (itemCount = 3) => {
        const items = [];
        for (let i = 1; i <= itemCount; i++) {
            items.push(createItemGroupTemplate(i));
        }
        return ['core/group', { className: 'foxtrot-tab-pane scroll-opacity-animation' }, items];
    };

    const TEMPLATE = [
        createTabPaneTemplate(3),
        createTabPaneTemplate(3),
        createTabPaneTemplate(3)
    ];

    // --- HANDLERS ---

    const handleAddTab = () => {
        const newTabBlock = createBlock('core/group', { className: 'foxtrot-tab-pane' }, [
            createBlock('core/group', { className: 'foxtrot-content-item' }, [
                createBlock('core/group', { className: 'number-container' }, [
                    createBlock('core/heading', { level: 3, className: 'highlighted-heading', style: { color: { text: '#F8CF48' } }, content: '01' })
                ]),
                createBlock('core/heading', { level: 4, content: 'Heading' }),
                createBlock('core/paragraph', { content: 'Lorem ipsum...' })
            ]),
        ]);
        
        insertBlock(newTabBlock, innerBlocks.length, clientId);
        setAttributes({ tabTitles: [...tabTitles, `New Tab`], activeTab: innerBlocks.length });
    };

    // DELETE TAB HANDLER
    const handleDeleteTab = (index, event) => {
        event.stopPropagation(); // Prevent clicking the button from selecting the tab
        
        const blockToRemove = innerBlocks[index];
        if (!blockToRemove) return;

        // 1. Remove the InnerBlock (this deletes the actual content)
        removeBlock(blockToRemove.clientId);

        // 2. Remove the Title from attributes
        const newTitles = tabTitles.filter((_, i) => i !== index);
        
        // 3. Adjust activeTab so it doesn't break if we delete the last tab
        let newActiveTab = activeTab;
        if (activeTab >= newTitles.length) {
            newActiveTab = Math.max(0, newTitles.length - 1);
        }

        setAttributes({ 
            tabTitles: newTitles,
            activeTab: newActiveTab
        });
    };

    const handleAddItemGroup = () => {
        const activeTabBlock = innerBlocks[activeTab];
        if (!activeTabBlock) return;

        const currentCount = activeTabBlock.innerBlocks.length;
        const nextNum = formatNum(currentCount + 1);

        const newGroupBlock = createBlock('core/group', { className: 'foxtrot-content-item' }, [
            createBlock('core/group', { className: 'number-container' }, [
                createBlock('core/heading', { level: 3, className: 'highlighted-heading', style: { color: { text: '#F8CF48' } }, content: nextNum })
            ]),
            createBlock('core/heading', { level: 4, content: 'Heading' }),
            createBlock('core/paragraph', { content: 'Add description here...' })
        ]);

        insertBlock(newGroupBlock, currentCount, activeTabBlock.clientId);
    };

    const updateTabTitle = (value, index) => {
        const newTitles = [...tabTitles];
        newTitles[index] = value;
        setAttributes({ tabTitles: newTitles });
    };

    const blockProps = useBlockProps({ className: 'foxtrot-block tab-pattern-1-block' });

    const editorStyles = `
        #block-${clientId} .col-right > .block-editor-inner-blocks > .block-editor-block-list__layout > [data-type="core/group"] {
            display: none !important;
        }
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
                                        className={`tab-btn-wrapper ${activeTab === index ? 'active' : ''}`}
                                    >
                                        {/* DELETE BUTTON */}
                                        <Button
                                            className="delete-tab-btn"
                                            icon={close}
                                            label={__('Delete Tab', 'foxtrot')}
                                            onClick={(e) => handleDeleteTab(index, e)}
                                            showTooltip
                                        />
                                        
                                        <div 
                                            className="tab-btn"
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
                                    </div>
                                ))}
                                
                                <Tooltip text={__('Add New Tab', 'foxtrot')}>
                                    <Button 
                                        variant="secondary" 
                                        onClick={handleAddTab}
                                        style={{ marginTop: '25px', marginLeft: '20px' }}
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
                            />
                        </div>
                    </div>

                    <div className="col col-right">
                        <InnerBlocks 
                            template={TEMPLATE} 
                            allowedBlocks={['core/group']}
                            templateLock={false} 
                            renderAppender={() => (
                                <div className="tab-appender-custom">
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