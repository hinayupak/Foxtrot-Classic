import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText, InnerBlocks } from '@wordpress/block-editor';
import blockPreviewImage from './assets/preview.jpg'; 

const TEMPLATE = [
    ['core/columns', { className: 'row-bottom-inner', templateLock: 'all' }, [
        // Column 1
        ['core/column', { templateLock: false }, [
            ['core/image', {}],
            ['core/heading', { level: 4, content: 'Feature One' }],
            ['core/paragraph', { content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }]
        ]],
        // Column 2
        ['core/column', { templateLock: false }, [
            ['core/image', {}],
            ['core/heading', { level: 4, content: 'Feature Two' }],
            ['core/paragraph', { content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }]
        ]],
        // Column 3
        ['core/column', { templateLock: false }, [
            ['core/image', {}],
            ['core/heading', { level: 4, content: 'Feature Three' }],
            ['core/paragraph', { content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' }]
        ]]
    ]]
];

export default function Edit({ attributes, setAttributes }) {
    const { heading, isPreview } = attributes;
    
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
        className: 'foxtrot-block section-pattern-2-block'
    });

    return (
        <div { ...blockProps }>
            <div className="section-pattern-2-block__inner">
                
                {/* Top Row: Main Heading */}
                <div className="row row-top">
                    <RichText
                        tagName="h2"
                        className="section-main-heading"
                        value={ heading }
                        onChange={ ( newHeading ) => setAttributes( { heading: newHeading } ) }
                        placeholder={ __( 'Enter section title...', 'foxtrot' ) }
                        allowedFormats={ [ 'core/bold', 'core/italic' ] } // Optional: limit formatting
                    />
                </div>

                {/* Bottom Row: 3-Column Layout */}
                <div className="row row-bottom">
                    <InnerBlocks 
                        template={ TEMPLATE }
                        // templateLock="all" // Uncomment to strictly lock the 3 columns (prevent adding/deleting)
                    />
                </div>
                
            </div>
        </div>
    );
}