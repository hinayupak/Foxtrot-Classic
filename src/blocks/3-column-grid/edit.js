import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    useInnerBlocksProps, 
    RichText, 
    InspectorControls 
} from '@wordpress/block-editor';
import { 
    PanelBody, 
    TextControl, 
    ToggleControl 
} from '@wordpress/components';

// IMPORT PREVIEW IMAGE
import blockPreviewImage from './assets/preview.jpg'; 

const TEMPLATE = [
    [ 'foxtrot/card', { heading: 'Card One', text: 'Description for card one.' } ],
    [ 'foxtrot/card', { heading: 'Card Two', text: 'Description for card two.' } ],
    [ 'foxtrot/card', { heading: 'Card Three', text: 'Description for card three.' } ],
];

export default function Edit( { attributes, setAttributes } ) {
    const { 
        heading, 
        btnText, 
        btnUrl, 
        btnNewTab, 
        isPreview 
    } = attributes;

    // PREVIEW LOGIC
    if ( isPreview ) {
        return (
            <img 
                src={ blockPreviewImage } 
                alt={ __( 'Block Preview', 'foxtrot' ) } 
                style={ { width: '100%', height: 'auto', display: 'block' } }
            />
        );
    }

    // MAIN BLOCK PROPS
    const blockProps = useBlockProps( { 
        className: 'foxtrot-block foxtrot-three-column-grid' 
    } );

    // INNER BLOCKS PROPS 
    // We apply this to the <div class="content"> in the render part below
    const innerBlocksProps = useInnerBlocksProps( 
        { className: 'content' }, 
        { 
            allowedBlocks: [ 'foxtrot/card' ],
            template: TEMPLATE,
            orientation: 'horizontal'
        }
    );

    return (
        <>
            <InspectorControls>
                <PanelBody title={ __( 'Section Settings', 'foxtrot' ) }>
                    <TextControl
                        label={ __( 'Button URL', 'foxtrot' ) }
                        value={ btnUrl }
                        onChange={ ( value ) => setAttributes( { btnUrl: value } ) }
                    />
                    <ToggleControl
                        label={ __( 'Open in new tab', 'foxtrot' ) }
                        checked={ btnNewTab }
                        onChange={ ( value ) => setAttributes( { btnNewTab: value } ) }
                    />
                </PanelBody>
            </InspectorControls>

            <section { ...blockProps }>
                
                <div className="foxtrot-three-column-grid__inner">
                    
                    {/* ROW TOP: Heading (Left) + Button (Right) */}
                    <div className="row row-top">
                        <div className="col col-left">
                            <RichText
                                tagName="h2"
                                className="heading"
                                value={ heading }
                                onChange={ ( val ) => setAttributes( { heading: val } ) }
                                placeholder={ __( 'Section Heading...', 'foxtrot' ) }
                            />
                        </div>
                        <div className="col col-right">
                            <div className="btn-container">
                                <RichText
                                    tagName="span" 
                                    className="wp-block-button__link"
                                    value={ btnText }
                                    onChange={ ( val ) => setAttributes( { btnText: val } ) }
                                    placeholder={ __( 'Button Text...', 'foxtrot' ) }
                                    title={ __( 'Top Button Text', 'foxtrot' ) }
                                />
                            </div>
                        </div>
                    </div>

                    {/* ROW MIDDLE: The Grid Content */}
                    <div className="row row-middle">
                        <div { ...innerBlocksProps } />
                    </div>

                </div>

            </section>
        </>
    );
}