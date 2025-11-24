/**
 * Foxtrot Editor Settings
 */

import '../scss/editor.scss';
import { registerPlugin } from '@wordpress/plugins';
import { PluginSidebar } from '@wordpress/editor';
import { ToggleControl, PanelBody, TextareaControl } from '@wordpress/components';
import { useSelect, useDispatch } from '@wordpress/data';

const ALLOWED_POST_TYPES = [ 'post', 'page' ];

const FoxtrotSidebar = () => {
    // ... existing hooks ...
    const currentPostType = useSelect( ( select ) => select( 'core/editor' ).getCurrentPostType() );
    const meta = useSelect( ( select ) => select( 'core/editor' ).getEditedPostAttribute( 'meta' ) || {} );
    const { editPost } = useDispatch( 'core/editor' );
    
    const updateMeta = ( key, value ) => {
        editPost( { meta: { [ key ]: value } } );
    };

    if ( ! ALLOWED_POST_TYPES.includes( currentPostType ) ) {
        return null;
    }

    return (
        <PluginSidebar name="foxtrot-sidebar" title="Foxtrot Settings" icon="admin-settings">
            
            {/* ... Existing Panels (Header & Layout, Visibility) ... */}
            <PanelBody title="Header & Layout" initialOpen={ true }>
                 <ToggleControl
                    label="Enable Overlay Header"
                    checked={ !! meta._foxtrot_header_overlay }
                    onChange={ ( value ) => updateMeta( '_foxtrot_header_overlay', value ) }
                />
                <ToggleControl
                    label="Full Width Content"
                    checked={ !! meta._foxtrot_full_width }
                    onChange={ ( value ) => updateMeta( '_foxtrot_full_width', value ) }
                />
            </PanelBody>

            <PanelBody title="Visibility" initialOpen={ false }>
                <ToggleControl
                    label="Hide Page Title"
                    checked={ !! meta._foxtrot_hide_title }
                    onChange={ ( value ) => updateMeta( '_foxtrot_hide_title', value ) }
                />
                <ToggleControl
                    label="Hide Footer"
                    checked={ !! meta._foxtrot_hide_footer }
                    onChange={ ( value ) => updateMeta( '_foxtrot_hide_footer', value ) }
                />
            </PanelBody>

            {/* --- NEW: CODE INJECTION PANEL --- */}
            <PanelBody title="Code Injection" initialOpen={ false }>
                <p style={{ fontSize: '12px', color: '#666', marginBottom: '15px' }}>
                    Inject scripts or styles specific to this page only. 
                    <strong>Use with caution.</strong>
                </p>

                <TextareaControl
                    label="Header Code (Inside <head>)"
                    help="Great for meta tags, custom CSS, or tracking scripts."
                    value={ meta._foxtrot_code_head || '' }
                    onChange={ ( value ) => updateMeta( '_foxtrot_code_head', value ) }
                    rows={ 5 }
                />

                <TextareaControl
                    label="Footer Code (Before </body>)"
                    help="Great for JS that relies on the DOM being loaded."
                    value={ meta._foxtrot_code_footer || '' }
                    onChange={ ( value ) => updateMeta( '_foxtrot_code_footer', value ) }
                    rows={ 5 }
                />
            </PanelBody>

        </PluginSidebar>
    );
};

registerPlugin( 'foxtrot-sidebar-plugin', { render: FoxtrotSidebar } );