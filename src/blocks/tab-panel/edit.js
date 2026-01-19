import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    RichText, 
    useInnerBlocksProps 
} from '@wordpress/block-editor';
import { useEffect } from '@wordpress/element';

export default function Edit( { attributes, setAttributes, clientId, context } ) {
    const { label, tabId } = attributes;
    
    useEffect( () => {
        if ( ! tabId ) {
            setAttributes( { tabId: `tab-${clientId.substring( 0, 8 )}` } );
        }
    }, [] );

    // This context comes from the parent 'Tabs' block
    const isActive = context['foxtrot/activeTabId'] === tabId;

    const blockProps = useBlockProps( {
        className: `foxtrot-block tab-panel-block ${ isActive ? 'active-in-editor' : 'hidden-in-editor' }`,
    } );

    const innerBlocksProps = useInnerBlocksProps(
        { className: 'tab-panel-block__inner' },
        { 
            template: [ [ 'foxtrot/section-pattern-10', {} ] ],
            templateLock: false 
        }
    );

    return (
        <div { ...blockProps }>
            { /* Optional: Inner Label editing */ }
            <div style={{ padding: '10px', background: '#f9f9f9', borderBottom: '1px solid #eee', marginBottom: '10px', display: 'none' }}>
                <RichText
                    tagName="strong"
                    value={ label }
                    onChange={ ( val ) => setAttributes( { label: val } ) }
                />
            </div>

            <div { ...innerBlocksProps } />
        </div>
    );
}