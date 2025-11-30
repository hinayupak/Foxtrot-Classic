import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText, InspectorControls, MediaUpload, MediaUploadCheck, URLInput } from '@wordpress/block-editor';
import { PanelBody, Button, SelectControl, BaseControl, ToggleControl, TextareaControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';

export default function Edit( { attributes, setAttributes } ) {
    const { 
        bgVideoId, bgVideoUrl, bgImageId, bgImageUrl, bgFilter, // <--- New Attribute
        badgeImageId, badgeImageUrl, badgeText,
        headingLevel, title, description,
        btnPrimaryText, btnPrimaryUrl, btnPrimaryNewTab,
        btnSecondaryText, btnSecondaryUrl, btnSecondaryNewTab,
        minHeightSm, minHeightMd, minHeightLg, minHeightXl, minHeightXxl
    } = attributes;

    // ... (Keep your helper functions) ...
    const onSelectBgVideo = ( media ) => setAttributes( { bgVideoId: media.id, bgVideoUrl: media.url } );
    const onSelectBgImage = ( media ) => setAttributes( { bgImageId: media.id, bgImageUrl: media.url } );
    const onSelectBadgeImage = ( media ) => setAttributes( { badgeImageId: media.id, badgeImageUrl: media.url } );
    const TagName = headingLevel;

    // Block Height Preview Style
    const blockStyle = {
        minHeight: minHeightLg || minHeightSm || '500px'
    };

    return (
        <>
            <InspectorControls>
                {/* ... Keep Content Settings ... */}
                <PanelBody title={ __( 'Content Settings', 'foxtrot' ) }>
                   {/* ... options ... */} 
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

                {/* ... Keep Badge Settings ... */}
                <PanelBody title={ __( 'Badge Settings', 'foxtrot' ) } initialOpen={ false }>
                    {/* ... options ... */}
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

                {/* UPDATED: Background Media Panel */}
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
                    </BaseControl>

                    <hr />

                    {/* NEW: Overlay Filter Control */}
                    <TextareaControl
                        label={ __( 'Background Overlay (CSS)', 'foxtrot' ) }
                        help={ __( 'Enter a CSS gradient or color (e.g. linear-gradient(...) or rgba(0,0,0,0.5))', 'foxtrot' ) }
                        value={ bgFilter }
                        onChange={ ( val ) => setAttributes( { bgFilter: val } ) }
                        rows={ 4 }
                    />
                </PanelBody>
                
                {/* ... Keep Layout & Button Settings ... */}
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

            <div { ...useBlockProps( { className: 'hero-block', style: blockStyle } ) }>
                <div className="hero-block__bg">
                    { bgVideoUrl ? (
                        <video src={ bgVideoUrl } autoPlay muted loop playsInline />
                    ) : (
                        <img src={ bgImageUrl } alt="Hero Background" />
                    ) }
                    
                    {/* UPDATED: Apply the filter inline */}
                    <div className="hero-block__overlay" style={ { background: bgFilter } }></div>
                </div>

                <div className="hero-block__content">
                    {/* ... Keep content exactly as before ... */}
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
						className="hero-block__title"
						value={ title }
						onChange={ ( val ) => setAttributes( { title: val } ) }
						placeholder={ __( 'Write title...', 'foxtrot' ) }
					/>

					<RichText
						tagName="p"
						className="hero-block__desc"
						value={ description }
						onChange={ ( val ) => setAttributes( { description: val } ) }
						placeholder={ __( 'Write description...', 'foxtrot' ) }
					/>

					<div className="hero-block__buttons">
						<RichText
							tagName="span"
							className="wp-block-button__link"
							value={ btnPrimaryText }
							onChange={ ( val ) => setAttributes( { btnPrimaryText: val } ) }
							placeholder={ __( 'Primary Btn', 'foxtrot' ) }
						/>
						<RichText
							tagName="span"
							className="wp-block-button__link is-style-outline"
							value={ btnSecondaryText }
							onChange={ ( val ) => setAttributes( { btnSecondaryText: val } ) }
							placeholder={ __( 'Secondary Btn', 'foxtrot' ) }
						/>
					</div>
                </div>
            </div>
        </>
    );
}