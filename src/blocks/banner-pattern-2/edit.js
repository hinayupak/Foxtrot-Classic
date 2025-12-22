import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    RichText, 
    InspectorControls, 
    MediaUpload, 
    MediaUploadCheck, 
    BlockControls 
} from '@wordpress/block-editor';
import { 
    PanelBody, 
    Button, 
    BaseControl, 
    ToggleControl, 
    TextControl, 
    __experimentalUnitControl as UnitControl,
    ToolbarGroup,
    ToolbarButton
} from '@wordpress/components';
import { heading as headingIcon } from '@wordpress/icons';
import blockPreviewImage from './assets/preview.jpg'; 

export default function Edit( { attributes, setAttributes } ) {
    const { 
        bgImageId, bgImageUrl,
        headingLevel, title, subheading,
        btnPrimaryText, btnPrimaryUrl, btnPrimaryNewTab,
        btnSecondaryText, btnSecondaryUrl, btnSecondaryNewTab,
        minHeightSm, minHeightMd, minHeightLg, minHeightXl, minHeightXxl,
        isPreview
    } = attributes;

    if ( isPreview ) {
        return (
            <img 
                src={ blockPreviewImage } 
                alt={ __( 'Block Preview', 'foxtrot' ) } 
                style={ { width: '100%', height: 'auto', display: 'block' } }
            />
        );
    }

    const onSelectBgImage = ( media ) => setAttributes( { bgImageId: media.id, bgImageUrl: media.url } );
    const removeBgImage = () => setAttributes( { bgImageId: 0, bgImageUrl: '' } );

    const blockStyle = {
        '--banner-pattern-2-h-sm': minHeightSm || '384px',
        ...( minHeightMd && { '--banner-pattern-2-h-md': minHeightMd } ),
        ...( minHeightLg && { '--banner-pattern-2-h-lg': minHeightLg } ),
        ...( minHeightXl && { '--banner-pattern-2-h-xl': minHeightXl } ),
        ...( minHeightXxl && { '--banner-pattern-2-h-xxl': minHeightXxl } ),
        backgroundImage: bgImageUrl ? `url(${bgImageUrl})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    };

    const TagName = headingLevel;

    return (
        <>
            {/* --- Block Toolbar (Heading Level) --- */}
            <BlockControls>
                <ToolbarGroup>
                    <ToolbarButton
                        icon={ headingIcon }
                        label={ __( 'Change Heading Level', 'foxtrot' ) }
                        onClick={ () => {
                            // Simple toggle or cycling could go here, 
                            // but usually a dropdown is better. 
                            // For simplicity, keeping it simple or using standard Toolbar items.
                        } }
                    />
                    { ['h1', 'h2', 'h3', 'h4'].map( ( level ) => (
                        <ToolbarButton
                            key={ level }
                            isPressed={ headingLevel === level }
                            onClick={ () => setAttributes( { headingLevel: level } ) }
                        >
                            { level.toUpperCase() }
                        </ToolbarButton>
                    ) ) }
                </ToolbarGroup>
            </BlockControls>

            {/* --- Sidebar Settings --- */}
            <InspectorControls>
                
                <PanelBody title={ __( 'Background', 'foxtrot' ) } initialOpen={ true }>
                    <BaseControl label={ __( 'Background Image', 'foxtrot' ) }>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <MediaUploadCheck>
                                <MediaUpload
                                    onSelect={ onSelectBgImage }
                                    allowedTypes={ [ 'image' ] }
                                    value={ bgImageId }
                                    render={ ( { open } ) => (
                                        <Button variant="secondary" onClick={ open }>
                                            { bgImageId ? __( 'Replace', 'foxtrot' ) : __( 'Upload', 'foxtrot' ) }
                                        </Button>
                                    ) }
                                />
                            </MediaUploadCheck>
                            { bgImageUrl && (
                                <Button variant="link" isDestructive onClick={ removeBgImage }>
                                    { __( 'Remove', 'foxtrot' ) }
                                </Button>
                            ) }
                        </div>
                    </BaseControl>
                    { bgImageUrl && (
                        <div style={{ marginTop: '10px' }}>
                            <img src={ bgImageUrl } alt="Background Preview" style={{ width: '100%', borderRadius: '4px' }} />
                        </div>
                    )}
                </PanelBody>
                
                <PanelBody title={ __( 'Dimensions (Min-Height)', 'foxtrot' ) } initialOpen={ false }>
                    <p className="description">
                        { __( 'Set minimum heights for responsive breakpoints.', 'foxtrot' ) }
                    </p>
                    <UnitControl label="Mobile (Default)" value={ minHeightSm } onChange={ ( val ) => setAttributes( { minHeightSm: val } ) } />
                    <UnitControl label="Tablet (Md)" value={ minHeightMd } onChange={ ( val ) => setAttributes( { minHeightMd: val } ) } />
                    <UnitControl label="Desktop (Lg)" value={ minHeightLg } onChange={ ( val ) => setAttributes( { minHeightLg: val } ) } />
                    <UnitControl label="Wide (Xl)" value={ minHeightXl } onChange={ ( val ) => setAttributes( { minHeightXl: val } ) } />
                    <UnitControl label="Ultra Wide (XXL)" value={ minHeightXxl } onChange={ ( val ) => setAttributes( { minHeightXxl: val } ) } />
                </PanelBody>
                
                <PanelBody title={ __( 'Primary Button', 'foxtrot' ) } initialOpen={ false }>
                    <TextControl
                        label={ __( 'Button Text', 'foxtrot' ) }
                        value={ btnPrimaryText }
                        onChange={ ( val ) => setAttributes( { btnPrimaryText: val } ) }
                    />
                    <TextControl
                        label={ __( 'Button URL', 'foxtrot' ) }
                        value={ btnPrimaryUrl }
                        onChange={ ( val ) => setAttributes( { btnPrimaryUrl: val } ) }
                    />
                    <ToggleControl
                        label={ __( 'Open in new tab', 'foxtrot' ) }
                        checked={ btnPrimaryNewTab }
                        onChange={ ( val ) => setAttributes( { btnPrimaryNewTab: val } ) }
                    />
                </PanelBody>

                <PanelBody title={ __( 'Secondary Button', 'foxtrot' ) } initialOpen={ false }>
                    <TextControl
                        label={ __( 'Button Text', 'foxtrot' ) }
                        value={ btnSecondaryText }
                        onChange={ ( val ) => setAttributes( { btnSecondaryText: val } ) }
                    />
                    <TextControl
                        label={ __( 'Button URL', 'foxtrot' ) }
                        value={ btnSecondaryUrl }
                        onChange={ ( val ) => setAttributes( { btnSecondaryUrl: val } ) }
                    />
                    <ToggleControl
                        label={ __( 'Open in new tab', 'foxtrot' ) }
                        checked={ btnSecondaryNewTab }
                        onChange={ ( val ) => setAttributes( { btnSecondaryNewTab: val } ) }
                    />
                </PanelBody>

            </InspectorControls>

            <div { ...useBlockProps( { className: 'foxtrot-block banner-pattern-2-block', style: blockStyle } ) }>
                <div className="banner-pattern-2-block__inner">
                    <div className="col col-left">
                        <RichText
                            tagName={ TagName }
                            className="heading"
                            value={ title }
                            onChange={ ( val ) => setAttributes( { title: val } ) }
                            placeholder={ __( 'Write title...', 'foxtrot' ) }
                            allowedFormats={ [ 'core/bold', 'core/italic' ] }
                        />

                        <RichText
                            tagName="div"
                            className="subheading"
                            value={ subheading }
                            onChange={ ( val ) => setAttributes( { subheading: val } ) }
                            placeholder={ __( 'Write subheading...', 'foxtrot' ) }
                        />
                    </div>

                    <div className="col col-right">
                        <div className="btn-container">
                            {/* Primary Button */}
                            <div className="wp-block-button__link">
                                <RichText
                                    tagName="span"
                                    value={btnPrimaryText}
                                    onChange={(val) => setAttributes({ btnPrimaryText: val })}
                                    placeholder="Primary Button"
                                    allowedFormats={[]} 
                                />
                            </div>

                            {/* Secondary Button */}
                            <div className="wp-block-button__link is-style-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                                <RichText
                                    tagName="span"
                                    value={btnSecondaryText}
                                    onChange={(val) => setAttributes({ btnSecondaryText: val })}
                                    placeholder="Secondary Button"
                                    allowedFormats={[]} 
                                />
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none">
                                    <path d="M1 6.5H16" stroke="#F8CF48" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="#F8CF48" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}