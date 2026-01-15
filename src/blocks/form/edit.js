import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    InnerBlocks, 
    InspectorControls 
} from '@wordpress/block-editor';
import { 
    PanelBody, 
    TextareaControl
} from '@wordpress/components';
import blockPreviewImage from './assets/preview.jpg';

export default function Edit({ attributes, setAttributes }) {
    const { formCode, isPreview } = attributes;

    // 1. Preview Mode handling
    if ( isPreview ) {
        return <img src={ blockPreviewImage } alt={ __( 'Preview', 'foxtrot' ) } />;
    }

    // 2. Define the template for Column 1
    const COLUMN_1_TEMPLATE = [
        ['core/group', { className: 'top-texts' }, [
            ['core/heading', { 
                level: 2, 
                placeholder: 'Enter Heading...', 
                content: 'Book A Consultation' 
            }],
            ['core/paragraph', { 
                placeholder: 'Enter description text here...', 
                content: 'Lorem ipsum dolor sit amet consectetur. Tempor adipiscing id hac leo sed facilisis neque netus. Mi ut vel morbi nisl. Gravida vitae neque et in.' 
            }],
        ]],

        ['core/separator', { className: 'is-style-wide' }],

        ['core/group', { 
            className: 'links', 
            layout: { type: 'flex', orientation: 'vertical' } 
        }, [
            ['core/paragraph', { className: 'link-label', placeholder: 'Label', content: 'Email:' }],
            ['core/paragraph', { className: 'link-value', placeholder: 'example@domain.com', content: 'example@domain.com' }],
            ['core/paragraph', { className: 'link-label', placeholder: 'Label', content: 'Phone:' }],
            ['core/paragraph', { className: 'link-value', placeholder: '571.556.3394', content: '571.556.3394' }],
        ]],
    ];

    const blockProps = useBlockProps({
        className: 'foxtrot-block form-block'
    });

    return (
        <div {...blockProps}>
            <InspectorControls>
                <PanelBody title={__('Form Configuration', 'foxtrot')}>
                    <TextareaControl
                        label={__('Shortcode or Embed Code', 'foxtrot')}
                        value={formCode}
                        onChange={(val) => setAttributes({ formCode: val })}
                        help={__('Paste your Gravity Forms or CF7 shortcode or embed code here.', 'foxtrot')}
                    />
                </PanelBody>
            </InspectorControls>

            <div className="form-block__inner">
                <div className="wp-block-columns">
                    
                    {/* Column 1: Standard WP Blocks */}
                    <div className="wp-block-column">
                        <InnerBlocks
                            template={COLUMN_1_TEMPLATE}
                            templateLock={false} 
                        />
                    </div>

                    {/* Column 2: Custom Attribute Field */}
                    <div className="wp-block-column">
                        <div className="form-code">
                            { formCode ? (
                                <div className="form-code-badge">
                                    <span className="dashicons dashicons-shortcode"></span>
                                    <code>{ formCode }</code>
                                </div>
                            ) : (
                                <div className="form-code-empty">
                                    { __( 'Paste code in the sidebar settings.', 'foxtrot' ) }
                                </div>
                            ) }
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}