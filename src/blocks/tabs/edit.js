import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    useInnerBlocksProps, 
    store as blockEditorStore,
    RichText 
} from '@wordpress/block-editor';
import { useSelect, useDispatch } from '@wordpress/data';
import { createBlock } from '@wordpress/blocks';
import { Button, Tooltip } from '@wordpress/components';
import { close, plus } from '@wordpress/icons';
import { useEffect } from '@wordpress/element';

export default function Edit( { attributes, setAttributes, clientId } ) {
    const { activeTabId } = attributes;
    const { insertBlock, removeBlock, updateBlockAttributes } = useDispatch( blockEditorStore );

    const innerBlocks = useSelect( ( select ) => 
        select( blockEditorStore ).getBlock( clientId ).innerBlocks, 
        [ clientId ] 
    );

    useEffect( () => {
        if ( innerBlocks.length > 0 && ! activeTabId ) {
            setAttributes( { activeTabId: innerBlocks[0].attributes.tabId } );
        }
    }, [ innerBlocks, activeTabId ] );

    const blockProps = useBlockProps( { className: 'foxtrot-block tabs-block' } );
    
    const innerBlocksProps = useInnerBlocksProps(
        { className: 'tabs-block__inner' },
        { 
            template: [
                [ 'foxtrot/tab-panel', { label: 'Tab 1' } ],
                [ 'foxtrot/tab-panel', { label: 'Tab 2' } ]
            ],
            allowedBlocks: [ 'foxtrot/tab-panel' ],
            renderAppender: false 
        }
    );

    const addTab = () => {
        const newTab = createBlock( 'foxtrot/tab-panel', { label: 'New Tab' } );
        insertBlock( newTab, innerBlocks.length, clientId );
    };

    return (
        <div { ...blockProps }>
            <div className="tabs-editor-nav">
                { innerBlocks.map( ( block ) => (
                    <div 
                        key={ block.clientId } 
                        className={ `tab-nav-item ${ activeTabId === block.attributes.tabId ? 'is-active' : '' }` }
                        
                    >
                        { /* CLICKABLE AREA FOR SWITCHING */ }
                        <div 
                            onClick={ () => setAttributes( { activeTabId: block.attributes.tabId } ) }
                            style={{ cursor: 'pointer', marginRight: '10px' }}
                        >
                            <RichText
                                tagName="span"
                                value={ block.attributes.label }
                                onChange={ ( newLabel ) => {
                                    updateBlockAttributes( block.clientId, { label: newLabel } );
                                } }
                                placeholder={ __( 'Tab Title' ) }
                            />
                        </div>
                        
                        <Button
							className="delete-tab-btn"
							icon={close}
							label={__('Delete Tab', 'foxtrot')}
							onClick={(e) => removeBlock( block.clientId ) }
							showTooltip
                        />
                    </div>
                ) ) }

                <Button 
					className='add-tab-btn'
                    icon={ plus } 
                    onClick={ addTab } 
                    variant="secondary"
                >
                    { __( 'Add New Tab' ) }
                </Button>
            </div>

            <div { ...innerBlocksProps } />

            <style>{ `
                .hidden-in-editor { display: none !important; }
                .active-in-editor { display: flex !important; }
            ` }</style>
        </div>
    );
}