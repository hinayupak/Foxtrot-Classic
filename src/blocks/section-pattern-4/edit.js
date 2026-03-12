import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    RichText, 
    InnerBlocks, 
    URLInput ,
    InspectorControls
} from '@wordpress/block-editor';
import { PanelBody, ToggleControl, BaseControl } from '@wordpress/components';
import blockPreviewImage from './assets/preview.jpg'; 

export default function Edit({ attributes, setAttributes }) {
    const { openOnHover, accordionRedirectUrl, heading, longText, btnText, btnUrl, btnNewTab, isPreview } = attributes;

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
            ['core/paragraph', { placeholder: 'Add details content here...', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.'}]
        ]],
        ['core/details', { summary: 'Accordion Item #2', showContent: false }, [
            ['core/paragraph', { placeholder: 'Add details content here...', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.'}]
        ]],
        ['core/details', { summary: 'Accordion Item #3', showContent: false }, [
            ['core/paragraph', { placeholder: 'Add details content here...', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.'}]
        ]],
    ];

    const blockProps = useBlockProps({
        className: 'foxtrot-block section-pattern-4-block'
    });

    return (
        <>
            <InspectorControls>
                <PanelBody title={__('Section 4 Settings', 'foxtrot')}>
                    <ToggleControl
                        label={__('Open accordion on hover', 'foxtrot')}
                        help="Only applies on screens 769px and above"
                        checked={attributes.openOnHover}
                        onChange={(value) => setAttributes({ openOnHover: value })}
                    />
                    <BaseControl
                        label={__('Accordion redirect URL', 'foxtrot')}
                        help={__('Redirection URL when accordion icon is clicked', 'foxtrot')}
                    >
                        <URLInput
                            value={accordionRedirectUrl}
                            onChange={(value) => setAttributes({ accordionRedirectUrl: value })}
                        />
                    </BaseControl>
                    <BaseControl
                        label={__('Button URL', 'foxtrot')}
                    >
                        <URLInput
                            value={btnUrl}
                            onChange={(value) => setAttributes({ btnUrl: value })}
                        />
                    </BaseControl>
                    <ToggleControl
                        label={__('Open in new tab', 'foxtrot')}
                        checked={btnNewTab}
                        onChange={(value) => setAttributes({ btnNewTab: value })}
                    />
                </PanelBody>
            </InspectorControls>

            <div { ...blockProps }>
                <div className='section-pattern-4-block__inner'>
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
        </>
    );
}