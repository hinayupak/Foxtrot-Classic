/**
 * Foxtrot Editor Settings
 */
import '../scss/editor.scss';
import { registerPlugin } from '@wordpress/plugins';
import { PluginSidebar } from '@wordpress/editor';
import { 
    ToggleControl, 
    PanelBody, 
    TextareaControl, 
    RadioControl 
} from '@wordpress/components';
import { useSelect, useDispatch } from '@wordpress/data';
import { __ } from '@wordpress/i18n';

const ALLOWED_POST_TYPES = ['post', 'page'];
const TEXT_DOMAIN = 'foxtrot';

/**
 * Component: MetaToggle
 * MOVED OUTSIDE to prevent focus loss
 */
const MetaToggle = ({ label, metaKey, value, onChange }) => (
    <ToggleControl
        label={label}
        checked={!!value}
        onChange={(val) => onChange({ [metaKey]: val })}
        __nextHasNoMarginBottom
    />
);

/**
 * Component: MetaTextarea
 * MOVED OUTSIDE to prevent focus loss
 */
const MetaTextarea = ({ label, help, metaKey, value, onChange }) => (
    <TextareaControl
        label={label}
        help={help}
        value={value || ''}
        onChange={(val) => onChange({ [metaKey]: val })}
        rows={5}
        __nextHasNoMarginBottom
    />
);

const FoxtrotSidebar = () => {
    // Data Selection
    const { meta, currentPostType } = useSelect((select) => ({
        meta: select('core/editor').getEditedPostAttribute('meta') || {},
        currentPostType: select('core/editor').getCurrentPostType(),
    }), []);

    // Data Actions
    const { editPost } = useDispatch('core/editor');
    const updateMeta = (values) => editPost({ meta: values });

    // Early Exit
    if (!ALLOWED_POST_TYPES.includes(currentPostType)) return null;

    // Derived State
    const headerStyle = meta._foxtrot_header_overlay ? 'overlay' : 
                       (meta._foxtrot_header_minimal ? 'minimal' : 'default');

    return (
        <PluginSidebar 
            name="foxtrot-sidebar" 
            title={__('Foxtrot Settings', TEXT_DOMAIN)} 
            icon="admin-settings"
        >
            <PanelBody title={__('Layout', TEXT_DOMAIN)} initialOpen={true}>
                <RadioControl
                    label={__('Header Style', TEXT_DOMAIN)}
                    selected={headerStyle}
                    options={[
                        { label: __('Default', TEXT_DOMAIN), value: 'default' },
                        { label: __('Overlay', TEXT_DOMAIN), value: 'overlay' },
                        { label: __('Minimal', TEXT_DOMAIN), value: 'minimal' },
                    ]}
                    onChange={(val) => updateMeta({
                        _foxtrot_header_overlay: val === 'overlay',
                        _foxtrot_header_minimal: val === 'minimal'
                    })}
                />
                
                <hr style={{ margin: '15px 0' }} />

                <RadioControl
                    label={__('Footer Style', TEXT_DOMAIN)}
                    selected={meta._foxtrot_footer_minimal ? 'minimal' : 'default'}
                    options={[
                        { label: __('Default Footer', TEXT_DOMAIN), value: 'default' },
                        { label: __('Minimal Footer', TEXT_DOMAIN), value: 'minimal' },
                    ]}
                    onChange={(val) => updateMeta({ _foxtrot_footer_minimal: val === 'minimal' })}
                />

                <hr style={{ margin: '15px 0' }} />

                <MetaToggle 
                    label={__('Full Width Content', TEXT_DOMAIN)} 
                    metaKey="_foxtrot_full_width" 
                    value={meta._foxtrot_full_width} // Pass value explicitly
                    onChange={updateMeta}            // Pass function reference
                />
            </PanelBody>

            <PanelBody title={__('Visibility', TEXT_DOMAIN)} initialOpen={false}>
                <MetaToggle 
                    label={__('Hide Page Title', TEXT_DOMAIN)} 
                    metaKey="_foxtrot_hide_title" 
                    value={meta._foxtrot_hide_title}
                    onChange={updateMeta}
                />
                <hr />
                <MetaToggle 
                    label={__('Hide Footer', TEXT_DOMAIN)} 
                    metaKey="_foxtrot_hide_footer" 
                    value={meta._foxtrot_hide_footer}
                    onChange={updateMeta}
                />
            </PanelBody>

            <PanelBody title={__('Code Injection', TEXT_DOMAIN)} initialOpen={false}>
                <p className="sidebar-help-text">
                    {__('Inject scripts specific to this page only.', TEXT_DOMAIN)}
                </p>

                <MetaTextarea
                    label={__('Header Code', TEXT_DOMAIN)}
                    help={__('Inside <head> tag.', TEXT_DOMAIN)}
                    metaKey="_foxtrot_code_head"
                    value={meta._foxtrot_code_head}
                    onChange={updateMeta}
                />

                <MetaTextarea
                    label={__('Footer Code', TEXT_DOMAIN)}
                    help={__('Before </body> tag.', TEXT_DOMAIN)}
                    metaKey="_foxtrot_code_footer"
                    value={meta._foxtrot_code_footer}
                    onChange={updateMeta}
                />
            </PanelBody>
        </PluginSidebar>
    );
};

registerPlugin('foxtrot-sidebar-plugin', { render: FoxtrotSidebar });