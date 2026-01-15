import { __ } from '@wordpress/i18n';
import { 
    useBlockProps, 
    InnerBlocks, 
    InspectorControls, 
    RichText,
    store as blockEditorStore 
} from '@wordpress/block-editor';
import { 
    PanelBody, 
    RangeControl, 
    ToggleControl, 
    TextControl, 
    Button 
} from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data'; // Added useSelect
import { createBlock } from '@wordpress/blocks';
import blockPreviewImage from './assets/preview.jpg'; 

// --- Icons ---
const IconPrev = <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22.5 12H1.5M10 3.5L1.5 12L10 20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const IconNext = <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.5 12H22.5M14 3.5L22.5 12L14 20.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;

export default function Edit({ attributes, setAttributes, clientId }) {
    const { 
        heading, longText,
        loop, autoplay, autoplayDelay, speed,
        isPreview
    } = attributes;

    const { insertBlock } = useDispatch(blockEditorStore);

    // 1. Get the current inner blocks to calculate the next year
    const innerBlocks = useSelect(
        (select) => select(blockEditorStore).getBlocks(clientId),
        [clientId]
    );

    // Function to programmatically add a new card with incremented year
    const addTimelineCard = () => {
        const newCard = createBlock('core/group', { 
            className: 'timeline-card', 
            layout: { type: 'flex', orientation: 'vertical' } 
        }, [
            createBlock('core/heading', { 
                className: 'card-year', 
                level: 4, 
                placeholder: 'Enter date', 
                content: `Month Year`
            }),
            createBlock('core/group', { className: 'card-body', layout: { type: 'flex', orientation: 'vertical' } }, [
                createBlock('core/heading', { className: 'card-heading', level: 5, placeholder: 'Enter Heading...', content: 'Event Title' }),
                createBlock('core/paragraph', { className: 'card-text', placeholder: 'Write text...', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' })
            ])
        ]);

        insertBlock(newCard, undefined, clientId);
    };

    const blockProps = useBlockProps({ 
        className: 'foxtrot-block timeline-carousel-block is-editor-view' 
    });

    if ( isPreview ) {
        return <img src={ blockPreviewImage } alt={ __('Preview') } style={{ width: '100%', display: 'block' }} />;
    }

    // Helper to generate the initial template with incrementing years
    const generateTemplate = (count, startYear) => {
        return Array.from({ length: count }).map((_, i) => [
            'core/group', 
            { className: 'timeline-card', layout: { type: 'flex', orientation: 'vertical' } }, 
            [
                ['core/heading', { className: 'card-year', level: 4, content: `Month ${(startYear + i).toString()}` }],
                ['core/group', { className: 'card-body', layout: { type: 'flex', orientation: 'vertical' } }, [
                    ['core/heading', { className: 'card-heading', level: 5, content: 'Event Title' }],
                    ['core/paragraph', { className: 'card-text', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' }]
                ]]
            ]
        ]);
    };

    const SLIDER_TEMPLATE = generateTemplate(6, 2001);

    return (
        <>
            <InspectorControls>
                <PanelBody title={ __( 'Carousel Settings', 'foxtrot' ) } initialOpen={ false }>
                    <ToggleControl label="Infinite Loop" checked={loop} onChange={(v) => setAttributes({ loop: v })} __nextHasNoMarginBottom />
                    <ToggleControl label="Enable Autoplay" checked={autoplay} onChange={(v) => setAttributes({ autoplay: v })} __nextHasNoMarginBottom />
                    {autoplay && <RangeControl label="Delay (ms)" value={autoplayDelay} onChange={(v) => setAttributes({ autoplayDelay: v })} min={1000} max={10000} step={500} />}
                    <TextControl label={__('Animation Speed', 'foxtrot')} value={speed} onChange={(v) => setAttributes({ speed: v })} />
                </PanelBody>
            </InspectorControls>

            <div { ...blockProps }>
                <div className="timeline-carousel-block__inner">
                    
                    <div className="row row-top">
                        <div className='col col-left'>
                            <RichText
                                tagName="h2"
                                className="heading"
                                value={ heading }
                                onChange={ ( newHeading ) => setAttributes( { heading: newHeading } ) }
                                placeholder={ __( 'Enter section title...', 'foxtrot' ) }
                            />
                            <RichText
                                tagName="div"
                                className="subheading"
                                value={ longText }
                                onChange={ ( val ) => setAttributes( { longText: val } ) }
                                placeholder={ __( 'Write long text...', 'foxtrot' ) }
                            />
                        </div>
                        <div className='col col-right'>
                            <div className="slider-navigation">
                                <div className="nav-controls">
                                    <div className="swiper-button swiper-prev">{IconPrev}</div>
                                    <div className="swiper-button swiper-next">{IconNext}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row row-bottom is-editor-grid">
                        <InnerBlocks 
                            template={ SLIDER_TEMPLATE } 
                            allowedBlocks={ [ 'core/group' ] }
                            renderAppender={ false }
                            orientation="horizontal"
                        />
                        
                        <div className="timeline-add-card-wrapper">
                            <Button
                                onClick={addTimelineCard}
                                icon="plus"
                            >
                                {__('Add Timeline Card', 'foxtrot')}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}