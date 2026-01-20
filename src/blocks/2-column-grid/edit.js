import { __ } from '@wordpress/i18n';
import { useBlockProps, InnerBlocks } from '@wordpress/block-editor';
import blockPreviewImage from './assets/preview.jpg';

export default function Edit({attributes}) {
    const { isPreview } = attributes;

    if ( isPreview ) {
        return <img src={ blockPreviewImage } alt={ __( 'Preview', 'foxtrot' ) } />;
    }

    const TEMPLATE = [
        [ 'core/columns', { 
            templateLock: 'all', 
            className: 'row-1', 
            style: {
                spacing: {
                    margin: { bottom: '40px' }
                }
            }
        }, [
            [ 'core/column', { templateLock: false }, [
                [ 'core/heading', { level: 2, placeholder: 'Enter Heading...', content: 'Join The Team' } ]
            ] ],
            [ 'core/column', { templateLock: false, verticalAlignment: 'bottom' }, [
                [ 'core/paragraph', { placeholder: 'Enter paragraph text...', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.' } ]
            ] ],
        ] ],
        
        [ 'core/columns', { templateLock: 'all', className: 'row-2' }, [
            [ 'core/column', { templateLock: false }, [
                [ 'foxtrot/card', { heading: 'Scholarship', text: 'Lorem ipsum dolor sit amet, consectetur adipisci elit suspendisse varius. Lorem ipsum dolor sitam, consectetur adipisci dolor elit.', btnText: 'Contact us' ,linkWholeCard: true } ]
            ] ],
            [ 'core/column', { templateLock: false }, [
                [ 'foxtrot/card', { heading: 'CE Shop', text: 'Lorem ipsum dolor sit amet, consectetur adipisci elit suspendisse varius. Lorem ipsum dolor sitam, consectetur adipisci dolor elit.', btnText: 'Contact us' ,linkWholeCard: true } ]
            ] ],
        ] ]
    ];

    const blockProps = useBlockProps({ className: 'foxtrot-block two-column-grid-block' });

    return (
        <>
            <div {...blockProps}>
                <div className='two-column-grid-block__inner'>
                    <InnerBlocks
                        template = {TEMPLATE}
                    />
                </div>
            </div>
        </>
    );
}