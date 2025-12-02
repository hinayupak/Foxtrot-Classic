import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls, RichText } from '@wordpress/block-editor';
import { PanelBody, TextControl, TextareaControl, RangeControl } from '@wordpress/components';

import blockPreviewImage from './assets/preview.jpg'; 

export default function Edit( { attributes, setAttributes } ) {
    const {
        column1Number, column1Suffix, column1Text,
        column2Number, column2Suffix, column2Text,
        column3Number, column3Suffix, column3Text,
        animationDuration,
        isPreview
    } = attributes;

    if ( isPreview ) {
        return <img src={ blockPreviewImage } alt="Preview" style={ { width: '100%', height: 'auto', display: 'block' } } />;
    }

    const updateAttr = ( attr, value ) => setAttributes( { [ attr ]: value } );

    return (
        <>
            <InspectorControls>
                <PanelBody title={ __( 'Animation Settings', 'foxtrot' ) }>
                    <RangeControl
                        label={ __( 'Duration (Seconds)', 'foxtrot' ) }
                        value={ animationDuration }
                        onChange={ ( val ) => updateAttr( 'animationDuration', val ) }
                        min={ 0.1 }
                        max={ 5 }
                        step={ 0.1 }
                    />
                </PanelBody>

                <PanelBody title={ __( 'Column 1', 'foxtrot' ) } initialOpen={ true }>
                    <TextControl
                        label="Number"
                        value={ column1Number }
                        onChange={ ( val ) => updateAttr( 'column1Number', val ) }
                    />
                    <TextControl label="Suffix" value={ column1Suffix } onChange={ ( val ) => updateAttr( 'column1Suffix', val ) } />
                    <TextareaControl label="Text" value={ column1Text } onChange={ ( val ) => updateAttr( 'column1Text', val ) } />
                </PanelBody>

                <PanelBody title={ __( 'Column 2', 'foxtrot' ) } initialOpen={ false }>
                    <TextControl
                        label="Number"
                        value={ column2Number }
                        onChange={ ( val ) => updateAttr( 'column2Number', val ) }
                    />
                    <TextControl label="Suffix" value={ column2Suffix } onChange={ ( val ) => updateAttr( 'column2Suffix', val ) } />
                    <TextareaControl label="Text" value={ column2Text } onChange={ ( val ) => updateAttr( 'column2Text', val ) } />
                </PanelBody>

                <PanelBody title={ __( 'Column 3', 'foxtrot' ) } initialOpen={ false }>
                    <TextControl
                        label="Number"
                        value={ column3Number }
                        onChange={ ( val ) => updateAttr( 'column3Number', val ) }
                    />
                    <TextControl label="Suffix" value={ column3Suffix } onChange={ ( val ) => updateAttr( 'column3Suffix', val ) } />
                    <TextareaControl label="Text" value={ column3Text } onChange={ ( val ) => updateAttr( 'column3Text', val ) } />
                </PanelBody>
            </InspectorControls>

            <div { ...useBlockProps( { className: 'foxtrot-block counter-block' } ) }>
                <div className="counter-block__inner" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                    { [
                        { num: column1Number, suf: column1Suffix, txt: column1Text },
                        { num: column2Number, suf: column2Suffix, txt: column2Text },
                        { num: column3Number, suf: column3Suffix, txt: column3Text }
                    ].map( ( col, index ) => (
                        <div key={ index } className="counter-block__col">
                            <div className="counter-block__number-wrapper">
                                
                                <RichText
                                    tagName="span"
                                    className="counter-block__number"
                                    value={ col.num }
                                    onChange={ ( val ) => updateAttr( `column${index+1}Number`, val ) }
                                    placeholder="0"
                                    // Disable formatting so they can't make the number Bold/Italic
                                    allowedFormats={ [] } 
                                    disableLineBreaks={ true }
                                />

                                <RichText
                                    tagName="span"
                                    className="counter-block__suffix"
                                    value={ col.suf }
                                    onChange={ ( val ) => updateAttr( `column${index+1}Suffix`, val ) }
                                    placeholder="+"
                                    allowedFormats={ [] }
                                    disableLineBreaks={ true }
                                />
                            </div>
                            
                            <RichText
                                tagName="div"
                                className="counter-block__text"
                                value={ col.txt }
                                onChange={ ( val ) => updateAttr( `column${index+1}Text`, val ) }
                                placeholder={ __( 'Write description...', 'foxtrot' ) }
                            />
                        </div>
                    ) ) }
                </div>
            </div>
        </>
    );
}