import { __ } from '@wordpress/i18n';
import { useBlockProps, InnerBlocks, store as blockEditorStore } from '@wordpress/block-editor';
import { useSelect, useDispatch } from '@wordpress/data';
import { createBlock } from '@wordpress/blocks';
import { Button, Tooltip } from '@wordpress/components';
import { useState } from '@wordpress/element';
import blockPreviewImage from './assets/preview.jpg';

/**
 * Block Constants & Templates
 */
const TAB_GROUP_BLOCK = 'core/group';
const TAB_HEADING_BLOCK = 'core/heading';
const PATTERN_BLOCK = 'foxtrot/section-pattern-10';

/**
 * Configuration for the locked heading.
 * Prevents removal and movement while allowing content editing.
 */
const HEADING_LOCK_CONFIG = {
    remove: true,
    move: true,
};

const HEADING_CONFIG = {
    level: 3,
    levelOptions: [3], // Restricts the toolbar to only show H3
    placeholder: __('Tab Title...', 'foxtrot'),
    className: 'tab-panel-heading u-hide-frontend',
    lock: {
        remove: true,
        move: true,
    }
};

const INITIAL_TEMPLATE = [
    [TAB_GROUP_BLOCK, { className: 'tab-content-panel' }, [
        [TAB_HEADING_BLOCK, { ...HEADING_CONFIG, content: __('Tab 1', 'foxtrot') }],
        [TAB_GROUP_BLOCK, { className: 'tab-panel-body' }, [[PATTERN_BLOCK, { templateLock: false }]]]
    ]],
    [TAB_GROUP_BLOCK, { className: 'tab-content-panel' }, [
        [TAB_HEADING_BLOCK, { ...HEADING_CONFIG, content: __('Tab 2', 'foxtrot') }],
        [TAB_GROUP_BLOCK, { className: 'tab-panel-body' }, [[PATTERN_BLOCK, { templateLock: false }]]]
    ]]
];

export default function Edit({ attributes, clientId }) {
    const { isPreview } = attributes;
    const [activeTab, setActiveTab] = useState(0);

    const { insertBlock, removeBlock } = useDispatch(blockEditorStore);

    /**
     * Select inner blocks for this specific instance.
     */
    const innerBlocks = useSelect(
        (select) => select(blockEditorStore).getBlock(clientId)?.innerBlocks || [],
        [clientId]
    );

    /**
     * Creates and inserts a new tab block structure with a locked heading.
     */
    const handleAddTab = () => {
        const nextIndex = innerBlocks.length;
        const newTab = createBlock(TAB_GROUP_BLOCK, { className: 'tab-content-panel' }, [
            createBlock(TAB_HEADING_BLOCK, { 
                ...HEADING_CONFIG, 
                content: `${__('Tab', 'foxtrot')} ${nextIndex + 1}` 
            }),
            createBlock(TAB_GROUP_BLOCK, { className: 'tab-panel-body' }, [
                createBlock(PATTERN_BLOCK, { templateLock: false })
            ])
        ]);
        
        insertBlock(newTab, nextIndex, clientId);
        setActiveTab(nextIndex);
    };

    /**
     * Removes a tab and updates state.
     */
    const handleDeleteTab = (tabClientId, index) => {
        if (innerBlocks.length <= 1) return;

        removeBlock(tabClientId);
        if (activeTab >= index && activeTab > 0) {
            setActiveTab(activeTab - 1);
        }
    };

    const blockProps = useBlockProps({
        className: `foxtrot-block tabs-v2-block active-tab-${activeTab} is-editor`
    });

    if (isPreview) {
        return (
            <div {...blockProps}>
                <img src={blockPreviewImage} alt={__('Tab Block Preview', 'foxtrot')} />
            </div>
        );
    }

    return (
        <div {...blockProps}>
            <div className="tabs-v2-block__inner">
                
                {/* Structural Navigation */}
                <nav className="tabs-nav" aria-label={__('Tab Navigation', 'foxtrot')}>
                    <div className="tabs-nav__inner" >
                        {innerBlocks.map((block, index) => {
                            const headingBlock = block.innerBlocks.find(b => b.name === TAB_HEADING_BLOCK);
                            const title = headingBlock?.attributes?.content || `${__('Tab', 'foxtrot')} ${index + 1}`;

                            return (
                                <div 
                                    key={block.clientId} 
                                    className={`tab-item-wrapper ${activeTab === index ? 'is-active' : ''}`}
                                >
                                    <button 
                                        className="tab-btn"
                                        onClick={() => setActiveTab(index)}
                                        type="button"
                                    >
                                        <span dangerouslySetInnerHTML={{ __html: title }} />
                                    </button>
                                    
                                    {innerBlocks.length > 1 && (
                                        <Tooltip text={__('Remove Tab', 'foxtrot')}>
                                            <Button
                                                icon="no-alt"
                                                onClick={() => handleDeleteTab(block.clientId, index)}
                                                className="tab-instructional-remove"
                                                isDestructive
                                            />
                                        </Tooltip>
                                    )}
                                </div>
                            );
                        })}
                        
                        <Button 
                            icon="plus" 
                            variant="secondary" 
                            onClick={handleAddTab}
                            className="tab-instructional-add"
                        >
                            {__('Add Tab', 'foxtrot')}
                        </Button>
                    </div>
                </nav>

                {/* Structural Content Panels */}
                <div className="tab-editor-panels">
                    <InnerBlocks 
                        template={INITIAL_TEMPLATE}
                        allowedBlocks={[TAB_GROUP_BLOCK]}
                        renderAppender={false}
                    />
                </div>
                
            </div>
        </div>
    );
}