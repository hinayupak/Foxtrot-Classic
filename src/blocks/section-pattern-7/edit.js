import { __ } from '@wordpress/i18n';
import { useBlockProps, InnerBlocks, InspectorControls, store as blockEditorStore } from '@wordpress/block-editor';
import { useSelect, useDispatch } from '@wordpress/data';
import { createBlock, cloneBlock } from '@wordpress/blocks';
import { Button, PanelBody, ToggleControl } from '@wordpress/components';
import blockPreviewImage from './assets/preview.jpg';

export default function Edit( { attributes, clientId, setAttributes } ) {
	const { isReversed, isPreview } = attributes;

	// 1. DYNAMICALLY FIND THE ACCORDION
	const { accordionClientId, lastAccordionItem, totalItems } = useSelect(
		( select ) => {
			const { getBlocks } = select( blockEditorStore );
			const rootBlocks = getBlocks( clientId );
			
			// Helper to find the accordion inside the nested columns
			const findBlockByName = ( blocks, name ) => {
				for ( const block of blocks ) {
					if ( block.name === name ) return block;
					if ( block.innerBlocks.length ) {
						const found = findBlockByName( block.innerBlocks, name );
						if ( found ) return found;
					}
				}
				return null;
			};

			const accordion = findBlockByName( rootBlocks, 'core/accordion' );

			return {
				accordionClientId: accordion?.clientId,
				lastAccordionItem: accordion?.innerBlocks?.[ accordion.innerBlocks.length - 1 ],
				totalItems: accordion?.innerBlocks?.length || 0,
			};
		},
		[ clientId ]
	);

	const { insertBlocks } = useDispatch( blockEditorStore );

	// 2. FIXED DUPLICATION LOGIC
	const duplicateLastAccordionItem = () => {
		if ( ! accordionClientId || ! lastAccordionItem ) return;

		// Clone the last item and ensure it's closed
		const newItem = cloneBlock( lastAccordionItem, { openByDefault: false } );

		// Insert at the very end of the accordion's inner blocks
		insertBlocks( newItem, totalItems, accordionClientId );
	};

	if ( isPreview ) {
		return <img src={ blockPreviewImage } alt={ __( 'Preview', 'foxtrot' ) } />;
	}

	const blockProps = useBlockProps( {
		className: `foxtrot-block section-pattern-6-block ${isReversed ? 'is-reversed' : ''}`,
	} );

	const arrowIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none"><path d="M1 6.5H16" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>`;

	const TEMPLATE = [
		['core/columns',
			{
				verticalAlignment: 'center',
				templateLock: false, 
			},
			[
				['core/column', {
                    templateLock: false,
                    className: 'media-column'
                }, [
                    ['core/image', {}],
                    // [ 'core/buttons', { className: 'visible-desktop' }, [
                    [ 'core/buttons', { }, [
                        [ 'core/button', { text: 'Book a consultation', className: 'is-style-fill' } ],
                        [ 'core/button',
                            {
                                text: 'Our work' + arrowIcon,
                                className: 'is-style-outline',
                                style: { color: { text: '#222' } },
                            },
                        ],
                    ], ],
                ], ],
				['core/column', { templateLock: false }, [
                    [ 'core/heading', { level: 2, content: 'Section about Loans' } ],
                    [ 'core/paragraph', { content: 'Lorem ipsum dolor sit amet consectetur. Tempor adipiscing id hac leo sed facilisis neque netus. Mi ut vel morbi nisl. Gravida vitae neque et in.' } ],
                    [ 'core/accordion',
                        { 
                            autoclose: true,
                            // 3. DISABLE DEFAULT ADD BUTTON
                            // 'all' prevents users from adding/deleting manually, 
                            // but insertBlocks() still works via your custom button.
                            templateLock: 'all', 
                            className: 'scroll-opacity-animation'
                        },
                        [
                            [ 'core/accordion-item', { openByDefault: true }, [
                                [
                                    'core/accordion-heading',
                                    { title: 'Benefit or Differentiator', level: 4, showIcon: false, className: 'is-hidden-icon' },
                                ],
                                [ 'core/accordion-panel', {}, [ [ 'core/paragraph', { content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.' } ] ] ],
                            ], ],

                            [ 'core/accordion-item', { openByDefault: false }, [
                                [
                                    'core/accordion-heading',
                                    { title: 'Benefit or Differentiator', level: 4, showIcon: false, className: 'is-hidden-icon' },
                                ],
                                [ 'core/accordion-panel', {}, [ [ 'core/paragraph', { content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.' } ] ] ],
                            ], ],

                            [ 'core/accordion-item', { openByDefault: false }, [
                                [
                                    'core/accordion-heading',
                                    { title: 'Benefit or Differentiator', level: 4, showIcon: false, className: 'is-hidden-icon' },
                                ],
                                [ 'core/accordion-panel', {}, [ [ 'core/paragraph', { content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla.' } ] ] ],
                            ], ],
                        ],
                    ],
					// Mobile buttons
                    // [ 'core/buttons', { className: 'visible-mobile' }, [
                    //     [ 'core/button', { text: 'Book a consultation', className: 'is-style-fill' } ],
                    //     [ 'core/button',
                    //         {
                    //             text: 'Our work' + arrowIcon,
                    //             className: 'is-style-outline',
                    //             style: { color: { text: '#222' } },
                    //         },
                    //     ],
                    // ], ],
                ], ],
			],
		],
	];

	return (
        <>
            <InspectorControls>
                <PanelBody title={__('Layout Settings', 'foxtrot')}>
                    <ToggleControl
                        label={__('Reverse Layout', 'foxtrot')}
                        help={isReversed ? __('Image on right.', 'foxtrot') : __('Image on left.', 'foxtrot')}
                        checked={!!isReversed}
                        onChange={(value) => setAttributes({ isReversed: value })}
                        __nextHasNoMarginBottom
                    />
                </PanelBody>
            </InspectorControls>

            <div { ...blockProps }>
                <div className="section-pattern-7-block__inner">
                    <InnerBlocks
                        template={ TEMPLATE }
                        renderAppender={() => (
                            <div style={{ padding: '10px', border: '1px dashed #ccc', textAlign: 'center', borderRadius: '4px', color: '#666', background: '#f9f9f9', marginTop: '20px' }}>
                                <Button 
                                    variant="link" 
                                    onClick={duplicateLastAccordionItem}
                                >
                                    {__('Add Accordion Item', 'foxtrot')}
                                </Button>
                            </div>
                        )}
                    />
                </div>
            </div>
        </>
	);
}