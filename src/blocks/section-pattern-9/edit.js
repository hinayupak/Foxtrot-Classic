import { __ } from '@wordpress/i18n';
import { useBlockProps, InnerBlocks, store as blockEditorStore } from '@wordpress/block-editor';
import { Button } from '@wordpress/components';
import { createBlock } from '@wordpress/blocks';
import { useDispatch, useSelect } from '@wordpress/data';
import blockPreviewImage from './assets/preview.jpg';

export default function Edit( { attributes, clientId } ) {
    const { isPreview } = attributes;

    // Get the insertBlocks action
    const { insertBlocks } = useDispatch( blockEditorStore );

    // Find the clientId of the "col-left" column so we know where to insert the new row
    const leftColumnId = useSelect( ( select ) => {
        const { getBlockOrder } = select( blockEditorStore );
        const rootInnerBlocks = getBlockOrder( clientId );
        if ( rootInnerBlocks.length > 0 ) {
            const columnBlocks = getBlockOrder( rootInnerBlocks[0] );
            return columnBlocks[0]; // This is the ID of 'col-left'
        }
        return null;
    }, [ clientId ] );

    if ( isPreview ) {
        return <img src={ blockPreviewImage } alt={ __( 'Preview', 'foxtrot' ) } />;
    }

    const blockProps = useBlockProps( {
        className: 'foxtrot-block section-pattern-9-block',
    } );

    // This handles the "Add Row" logic
    const addRow = () => {
        if ( ! leftColumnId ) return;

        // Define the blocks to be inserted
        const blocksToInsert = [
            createBlock( 'core/separator', { className: 'is-style-wide' } ),
            createBlock( 'core/columns', {}, [
                createBlock( 'core/column', {}, [
                    createBlock( 'core/heading', { level: 3, content: '50+' } ),
                    createBlock( 'core/paragraph', { content: 'Team members' } )
                ] ),
                createBlock( 'core/column', {}, [
                    createBlock( 'core/heading', { level: 3, content: '5k+' } ),
                    createBlock( 'core/paragraph', { content: 'Customers' } )
                ] )
            ] )
        ];

        // Insert blocks at the end of the left column
        insertBlocks( blocksToInsert, undefined, leftColumnId );
    };

    const TEMPLATE = [
        ['core/columns', { templateLock: false, },
            [
                ['core/column', { templateLock: false, className: 'col-left animation-group-counter' }, [
                    ['core/columns', {}, [
                        ['core/column', {}, [
                            ['core/heading', { level: 3, content: '2013', className: 'animation-counter' }],
                            ['core/paragraph', { content: 'Founded' }]
                        ]],
                        ['core/column', {}, [
                            ['core/heading', { level: 3, content: '$20m', className: 'animation-counter' }],
                            ['core/paragraph', { content: 'Product sales' }]
                        ]]
                    ]],
                    ['core/separator', { className: 'is-style-wide' }],
                    ['core/columns', {}, [
                        ['core/column', {}, [
                            ['core/heading', { level: 3, content: '50+', className: 'animation-counter' }],
                            ['core/paragraph', { content: 'Team members' }]
                        ]],
                        ['core/column', {}, [
                            ['core/heading', { level: 3, content: '5k+', className: 'animation-counter' }],
                            ['core/paragraph', { content: 'Customers' }]
                        ]]
                    ]],
                ]],
                ['core/column', { templateLock: false, className: 'col-right' }, [
                    [ 'core/heading', { level: 2, content: 'About us' } ],
                    [ 'core/paragraph', { content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Lorem ipsum dolor sit amet, consectetur adipiscing elit.' } ],
                    [ 'core/paragraph', { content: 'Lorem ipsum dolor sit amet consectetur. Tempor adipiscing id hac leo sed facilisis neque netus. Mi ut vel morbi nisl. Gravida vitae neque et in.' } ],
                ]],
            ],
        ],
    ];

    return (
        <div { ...blockProps }>
            <div className="section-pattern-9-block__inner">
                <InnerBlocks
                    template={ TEMPLATE }
                    renderAppender={() => (
                        <div style={{ padding: '10px', border: '1px dashed #ccc', textAlign: 'center', borderRadius: '4px', color: '#666', background: '#f9f9f9', marginTop: '20px' }}>
                            <Button 
                                variant="link" 
                                onClick={addRow}
                            >
                                {__('Add Row', 'foxtrot')}
                            </Button>
                        </div>
                    )}
                />
            </div>
        </div>
    );
}