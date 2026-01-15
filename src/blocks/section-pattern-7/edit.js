import { __ } from '@wordpress/i18n';
import { useBlockProps, InnerBlocks, store as blockEditorStore } from '@wordpress/block-editor';
import { useSelect, useDispatch } from '@wordpress/data';
import { createBlock, cloneBlock } from '@wordpress/blocks';
import { Button } from '@wordpress/components';
import blockPreviewImage from './assets/preview.jpg';

export default function Edit( { attributes, clientId } ) {
	const { isPreview } = attributes;

	// Get the Accordion's Client ID and its child blocks
	const { accordionBlock, accordionClientId } = useSelect(
		( select ) => {
			const { getBlocks, getBlockOrder } = select( blockEditorStore );
			const rootBlocks = getBlocks( clientId );
			
			// Navigate the template: Columns -> Right Column -> Accordion
			const columns = rootBlocks[ 0 ];
			const rightColumn = columns?.innerBlocks?.[ 1 ];
			const accordion = rightColumn?.innerBlocks?.[ 0 ];

			return {
				accordionBlock: accordion,
				accordionClientId: accordion?.clientId,
			};
		},
		[ clientId ]
	);

	const { insertBlocks } = useDispatch( blockEditorStore );

	// Duplicate the last item
	const duplicateLastAccordionItem = () => {
		if ( ! accordionBlock || ! accordionBlock.innerBlocks.length ) return;
		const lastItem = accordionBlock.innerBlocks[ accordionBlock.innerBlocks.length - 1 ];
		// Clone the block and set it to be closed by default
		const newItem = cloneBlock( lastItem, { openByDefault: false } );
		insertBlocks( newItem, accordionBlock.innerBlocks.length, accordionClientId );
	};

	if ( isPreview ) {
		return <img src={ blockPreviewImage } alt={ __( 'Preview', 'foxtrot' ) } />;
	}

	const blockProps = useBlockProps( {
		className: 'foxtrot-block section-pattern-6-block',
	} );

	const arrowIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none"><path d="M1 6.5H16" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="#222" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>`;

	const TEMPLATE = [
		['core/columns',
			{
				verticalAlignment: 'center',
				templateLock: false, 
			},
			[
				['core/column', { templateLock: 'all' }, [
                    ['core/image', {}],
                    [ 'core/buttons', { className: 'visible-desktop' }, [
                        [ 'core/button', { text: 'Book a consultation', className: 'is-style-fill' } ],
                        [ 'core/button',
                            {
                                text: 'Our work' + arrowIcon,
                                className: 'is-style-outline',
                                style: { border: { width: '0px' }, color: { text: '#222' } },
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
                            templateLock: false,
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
                    [ 'core/buttons', { className: 'visible-mobile' }, [
                        [ 'core/button', { text: 'Book a consultation', className: 'is-style-fill' } ],
                        [ 'core/button',
                            {
                                text: 'Our work' + arrowIcon,
                                className: 'is-style-outline',
                                style: { border: { width: '0px' }, color: { text: '#222' } },
                            },
                        ],
                    ], ],
                ], ],
			],
		],
	];

	return (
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
	);
}