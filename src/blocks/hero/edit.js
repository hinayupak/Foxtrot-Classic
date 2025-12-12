import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText, InspectorControls, MediaUpload, MediaUploadCheck, URLInput } from '@wordpress/block-editor';
import { PanelBody, Button, SelectControl, BaseControl, ToggleControl, TextareaControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';

// Preview image
import blockPreviewImage from './assets/preview.jpg'; 

export default function Edit( { attributes, setAttributes } ) {
    const { 
        bgVideoId, bgVideoUrl, bgImageId, bgImageUrl, bgFilter,
        badgeImageId, badgeImageUrl, badgeText,
        headingLevel, title, description,
        btnPrimaryText, btnPrimaryUrl, btnPrimaryNewTab,
        btnSecondaryText, btnSecondaryUrl, btnSecondaryNewTab,
        minHeightSm, minHeightMd, minHeightLg, minHeightXl, minHeightXxl,
        isPreview
    } = attributes;

    // Preview logic
    if ( isPreview ) {
        return (
            <img 
                src={ blockPreviewImage } 
                alt={ __( 'Block Preview', 'foxtrot' ) } 
                style={ { width: '100%', height: 'auto', display: 'block' } }
            />
        );
    }

    const onSelectBgVideo = ( media ) => setAttributes( { bgVideoId: media.id, bgVideoUrl: media.url } );
    const onSelectBgImage = ( media ) => setAttributes( { bgImageId: media.id, bgImageUrl: media.url } );
    const onSelectBadgeImage = ( media ) => setAttributes( { badgeImageId: media.id, badgeImageUrl: media.url } );
    const TagName = headingLevel;

    // Block Height Preview Style
    const blockStyle = {
        '--hero-h-sm': minHeightSm || '421px',
        ...( minHeightMd && { '--hero-h-md': minHeightMd } ),
        ...( minHeightLg && { '--hero-h-lg': minHeightLg } ),
        ...( minHeightXl && { '--hero-h-xl': minHeightXl } ),
        ...( minHeightXxl && { '--hero-h-xxl': minHeightXxl } ),
    };

    return (
        <>
            <InspectorControls>
                {/* ... Content Settings ... */}
                <PanelBody title={ __( 'Content Settings', 'foxtrot' ) }>
                   <SelectControl
                        label={ __( 'Heading Level', 'foxtrot' ) }
                        value={ headingLevel }
                        options={ [
                            { label: 'H1', value: 'h1' },
                            { label: 'H2', value: 'h2' },
                            { label: 'H3', value: 'h3' },
                            { label: 'H4', value: 'h4' },
                            { label: 'H5', value: 'h5' },
                        ] }
                        onChange={ ( val ) => setAttributes( { headingLevel: val } ) }
                    />
                </PanelBody>

                {/* ... Badge Settings ... */}
                <PanelBody title={ __( 'Badge Settings', 'foxtrot' ) } initialOpen={ false }>
                    <BaseControl label="Badge Icon">
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={ onSelectBadgeImage }
                                allowedTypes={ [ 'image', 'svg' ] } 
                                value={ badgeImageId }
                                render={ ( { open } ) => (
                                    <>
                                        { badgeImageUrl && (
                                            <img src={ badgeImageUrl } style={{ display: 'block', marginBottom: '10px', maxWidth: '50px' }} alt="Badge" /> 
                                        )}
                                        <Button variant="secondary" onClick={ open }>
                                            { badgeImageId ? __( 'Replace Badge', 'foxtrot' ) : __( 'Upload Badge', 'foxtrot' ) }
                                        </Button>
                                    </>
                                ) }
                            />
                        </MediaUploadCheck>
                        { badgeImageUrl && <Button variant="link" isDestructive onClick={ () => setAttributes( { badgeImageId: 0, badgeImageUrl: '' } ) }>Remove Badge</Button> }
                    </BaseControl>
                </PanelBody>

                <PanelBody title={ __( 'Background & Overlay', 'foxtrot' ) } initialOpen={ false }>
                    <BaseControl label="Background Video">
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={ onSelectBgVideo }
                                allowedTypes={ [ 'video' ] }
                                value={ bgVideoId }
                                render={ ( { open } ) => (
                                    <Button variant="secondary" onClick={ open }>
                                        { bgVideoId ? __( 'Replace Video', 'foxtrot' ) : __( 'Upload Video', 'foxtrot' ) }
                                    </Button>
                                ) }
                            />
                        </MediaUploadCheck>
                        { bgVideoUrl && <Button variant="link" isDestructive onClick={() => setAttributes({ bgVideoId: 0, bgVideoUrl: '' })}>Remove Video</Button> }
                    </BaseControl>
                    
                    <hr />

                    <BaseControl label="Fallback/Background Image">
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={ onSelectBgImage }
                                allowedTypes={ [ 'image' ] }
                                value={ bgImageId }
                                render={ ( { open } ) => (
                                    <Button variant="secondary" onClick={ open }>
                                        { bgImageId ? __( 'Replace Image', 'foxtrot' ) : __( 'Upload Image', 'foxtrot' ) }
                                    </Button>
                                ) }
                            />
                        </MediaUploadCheck>
                        
                        {/* --- ADDED: Remove Image Button --- */}
                        { bgImageUrl && (
                            <Button 
                                variant="link" 
                                isDestructive 
                                onClick={ () => setAttributes( { bgImageId: 0, bgImageUrl: '' } ) }
                            >
                                { __( 'Remove Image', 'foxtrot' ) }
                            </Button>
                        ) }
                        {/* ---------------------------------- */}
                        
                    </BaseControl>

                    <hr />

                    <TextareaControl
                        label={ __( 'Background Overlay (CSS)', 'foxtrot' ) }
                        help={ __( 'Enter a CSS gradient or color (e.g. linear-gradient(...) or rgba(0,0,0,0.5))', 'foxtrot' ) }
                        value={ bgFilter }
                        onChange={ ( val ) => setAttributes( { bgFilter: val } ) }
                        rows={ 4 }
                    />
                </PanelBody>
                
                 <PanelBody title={ __( 'Layout & Dimensions', 'foxtrot' ) } initialOpen={ false }>
                    <p className="description" style={{marginBottom: '10px', fontSize: '12px', color: '#666'}}>
                        Set minimum height for different screen sizes.
                    </p>
                    
                    <UnitControl
                        label="Default / Small (Mobile)"
                        value={ minHeightSm }
                        onChange={ ( val ) => setAttributes( { minHeightSm: val } ) }
                    />
                    <UnitControl
                        label="Medium (Tablet 768px+)"
                        value={ minHeightMd }
                        onChange={ ( val ) => setAttributes( { minHeightMd: val } ) }
                    />
                    <UnitControl
                        label="Large (Desktop 1024px+)"
                        value={ minHeightLg }
                        onChange={ ( val ) => setAttributes( { minHeightLg: val } ) }
                    />
                    <UnitControl
                        label="XL (1440px+)"
                        value={ minHeightXl }
                        onChange={ ( val ) => setAttributes( { minHeightXl: val } ) }
                    />
                    <UnitControl
                        label="XXL (1600px+)"
                        value={ minHeightXxl }
                        onChange={ ( val ) => setAttributes( { minHeightXxl: val } ) }
                    />
                </PanelBody>
                
                <PanelBody title={ __( 'Button Links', 'foxtrot' ) } initialOpen={ false }>
                    
                    <BaseControl label={ __( 'Primary Button', 'foxtrot' ) }>
                        <URLInput
                            className="block-editor-url-input__input"
                            value={ btnPrimaryUrl }
                            onChange={ ( val ) => setAttributes( { btnPrimaryUrl: val } ) }
                            autoFocus={ false }
                        />
                        <ToggleControl
                            label={ __( 'Open in new tab', 'foxtrot' ) }
                            checked={ btnPrimaryNewTab }
                            onChange={ ( val ) => setAttributes( { btnPrimaryNewTab: val } ) }
                            style={{ marginTop: '10px' }}
                        />
                    </BaseControl>
                    
                    <hr />

                    <BaseControl label={ __( 'Secondary Button', 'foxtrot' ) }>
                        <URLInput
                            className="block-editor-url-input__input"
                            value={ btnSecondaryUrl }
                            onChange={ ( val ) => setAttributes( { btnSecondaryUrl: val } ) }
                            autoFocus={ false }
                        />
                        <ToggleControl
                            label={ __( 'Open in new tab', 'foxtrot' ) }
                            checked={ btnSecondaryNewTab }
                            onChange={ ( val ) => setAttributes( { btnSecondaryNewTab: val } ) }
                            style={{ marginTop: '10px' }}
                        />
                    </BaseControl>

                </PanelBody>

            </InspectorControls>

            <div { ...useBlockProps( { className: 'foxtrot-block hero-block', style: blockStyle } ) }>
                <div className="hero-block__background">
                    { bgVideoUrl ? (
                        <video src={ bgVideoUrl } autoPlay muted loop playsInline />
                    ) : (
                        // Only render img if URL exists
                        bgImageUrl && <img src={ bgImageUrl } alt="Hero Background" />
                    ) }
                    
                    <div className="hero-block__overlay" style={ { background: bgFilter } }></div>
                </div>

                <div className="hero-block__inner">
                    
                    <div className="hero-block__row hero-block__row--top">
                        <div className="hero-block__badge">
                            <MediaUploadCheck>
                                <MediaUpload
                                    onSelect={ onSelectBadgeImage }
                                    allowedTypes={ [ 'image', 'svg' ] }
                                    value={ badgeImageId }
                                    render={ ( { open } ) => (
                                        <div className="hero-block__badge-img-wrapper" onClick={ open } style={{ cursor: 'pointer' }}>
                                            <img src={ badgeImageUrl } alt="Badge" />
                                        </div>
                                    ) }
                                />
                            </MediaUploadCheck>
                            <RichText
                                tagName="span"
                                className="hero-block__badge-text"
                                value={ badgeText }
                                onChange={ ( val ) => setAttributes( { badgeText: val } ) }
                                placeholder={ __( 'Badge Text', 'foxtrot' ) }
                            />
                        </div>

                        <RichText
                            tagName={ TagName }
                            className="hero-block__heading"
                            value={ title }
                            onChange={ ( val ) => setAttributes( { title: val } ) }
                            placeholder={ __( 'Write title...', 'foxtrot' ) }
                        />
                    </div>

                    <div className="hero-block__row hero-block__row--bottom">
                        <div className="hero-block__buttons">
                            <RichText
                                tagName="span"
                                className="wp-block-button__link"
                                value={ btnPrimaryText }
                                onChange={ ( val ) => setAttributes( { btnPrimaryText: val } ) }
                                placeholder={ __( 'Primary Btn', 'foxtrot' ) }
                            />
    
                            <span className="wp-block-button__link is-style-outline">
                                <RichText
                                    tagName="span"
                                    value={ btnSecondaryText }
                                    onChange={ ( val ) => setAttributes( { btnSecondaryText: val } ) }
                                    placeholder={ __( 'Secondary Btn', 'foxtrot' ) }
                                    allowedFormats={ [] } 
                                />

                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="13" viewBox="0 0 18 13" fill="none">
                                    <path d="M1 6.5H16" stroke="#F8CF48" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M12.3506 2L16.8506 6.5L12.3506 11" stroke="#F8CF48" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </span>
                        </div>

                        <RichText
                            tagName="p"
                            className="hero-block__desc"
                            value={ description }
                            onChange={ ( val ) => setAttributes( { description: val } ) }
                            placeholder={ __( 'Write description...', 'foxtrot' ) }
                        />
                    </div>
                </div>
            </div>
        </>
    );
}