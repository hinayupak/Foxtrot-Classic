import { __ } from '@wordpress/i18n';
import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';
import { InspectorControls } from '@wordpress/block-editor';
import { PanelBody, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import blockPreviewImage from './assets/preview.jpg';

export default function Edit({ attributes, setAttributes }) {
    const { minHeight, isPreview } = attributes;

    // Preview mode
    if (isPreview) {
        return <img src={blockPreviewImage} alt={__('Preview', 'foxtrot')} />;
    }

    const blockProps = useBlockProps({
        className: 'foxtrot-block banner-pattern-3-block',
        style: {
            '--banner-pattern-3-block-min-height': minHeight,
        }
    });

    const TEMPLATE = [
        [
            'core/group',
            { className: 'row-top' },
            [
                ['core/heading', { level: 2, content: 'Heading', className: 'heading' }],
                ['core/heading', { level: 3, content: 'Subheading', className: 'subheading' }],
            ]
        ],
        [
            'core/group',
            { className: 'row-bottom' },
            [
                [
                    'core/column',
                    { className: 'col-left' },
                    [
                        ['core/paragraph', { content: 'The real-world playbook for buying, selling, or relocating on military timelines. Written by a military relocation expert, this field guide breaks down the decisions, pitfalls, and insider strategies most service members only learn after it’s too late.' }]
                    ]
                ],
                [
                    'core/column',
                    { className: 'col-right' },
                    [
                        [
                            'core/buttons',
                            { className: 'btn-container' },
                            [
                                ['core/button', { text: 'Get your copy', className: 'is-style-fill' }]
                            ]
                        ]
                    ]
                ]
            ]
        ]
    ];

    return (
        <>
            {/* Inspector Controls for sidebar settings */}
            <InspectorControls>
                <PanelBody title={__('Dimensions', 'foxtrot')} initialOpen={true}>
                    <UnitControl
                        label={__('Min-Height', 'foxtrot')}
                        value={minHeight}
                        help={__('Set minimum height for the block', 'foxtrot')}
                        onChange={(val) => setAttributes({ minHeight: val })}
                    />
                </PanelBody>
            </InspectorControls>

            {/* Block content */}
            <div {...blockProps}>
                <div className="banner-pattern-3-block__inner">
                    <InnerBlocks template={TEMPLATE} />
                </div>
            </div>
        </>
    );
}