import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    RichText, 
    InnerBlocks, 
    InspectorControls
} from '@wordpress/block-editor';
import { PanelBody, ToggleControl, TextControl } from '@wordpress/components';
import blockPreviewImage from './assets/preview.jpg'; 

export default function Edit({ attributes, setAttributes }) {
    const { heading, longText, btnText, btnUrl, btnNewTab, isPreview } = attributes;

    if ( isPreview ) {
        return (
            <img 
                src={ blockPreviewImage } 
                alt={ __('Block Preview', 'foxtrot') } 
                style={{ width: '100%', height: 'auto', display: 'block' }} 
            />
        );
    }

    const TEMPLATE = [
        ['core/details', { summary: 'Accordion Item #1', showContent: true }, [
            ['core/paragraph', { placeholder: 'Add details content here...' }]
        ]],
        ['core/details', { summary: 'Accordion Item #2', showContent: false }, [
            ['core/paragraph', { placeholder: 'Add details content here...' }]
        ]],
        ['core/details', { summary: 'Accordion Item #3', showContent: false }, [
            ['core/paragraph', { placeholder: 'Add details content here...' }]
        ]],
    ];

    const blockProps = useBlockProps({
        className: 'foxtrot-block foxtrot-two-column-grid'
    });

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
                    />
                </PanelBody>
            </InspectorControls>

            <div { ...blockProps }>
                <div className='foxtrot-two-column-grid__inner'>
                    {/* Left Column */}
                    <div className="col col-left">
                        <RichText
                            tagName="h2"
                            className="heading"
                            value={heading}
                            onChange={(value) => setAttributes({ heading: value })}
                            placeholder={__('Enter Heading...', 'foxtrot')}
                        />
                        <RichText
                            tagName="p"
                            className="long-text"
                            value={longText}
                            onChange={(value) => setAttributes({ longText: value })}
                            placeholder={__('Enter description text...', 'foxtrot')}
                        />
                        <div className="btn-container">
                            <RichText
                                tagName="span"
                                className="wp-block-button__link"
                                value={btnText}
                                onChange={(value) => setAttributes({ btnText: value })}
                                allowedFormats={[]} 
                            />
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="col col-right">
                        <div className="editor-content">
                            <div className="foxtrot-accordion-group">
                                <InnerBlocks 
                                    template={TEMPLATE} 
                                    allowedBlocks={['core/details']}
                                    templateLock={false} 
                                    renderAppender={InnerBlocks.ButtonBlockAppender}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}