<?php
function cptui_register_my_cpts_team_members() {

	/**
	 * Post Type: Team Members.
	 */

	$labels = [
		"name" => esc_html__( "Team Members", "custom-post-type-ui" ),
		"singular_name" => esc_html__( "Team Member", "custom-post-type-ui" ),
		"menu_name" => esc_html__( "Team Members", "custom-post-type-ui" ),
		"all_items" => esc_html__( "All Team Members", "custom-post-type-ui" ),
		"add_new" => esc_html__( "Add new", "custom-post-type-ui" ),
		"add_new_item" => esc_html__( "Add new Team Member", "custom-post-type-ui" ),
		"edit_item" => esc_html__( "Edit Team Member", "custom-post-type-ui" ),
		"new_item" => esc_html__( "New Team Member", "custom-post-type-ui" ),
		"view_item" => esc_html__( "View Team Member", "custom-post-type-ui" ),
		"view_items" => esc_html__( "View Team Members", "custom-post-type-ui" ),
		"search_items" => esc_html__( "Search Team Members", "custom-post-type-ui" ),
		"not_found" => esc_html__( "No Team Members found", "custom-post-type-ui" ),
		"not_found_in_trash" => esc_html__( "No Team Members found in trash", "custom-post-type-ui" ),
		"parent" => esc_html__( "Parent Team Member:", "custom-post-type-ui" ),
		"featured_image" => esc_html__( "Featured image for this Team Member", "custom-post-type-ui" ),
		"set_featured_image" => esc_html__( "Set featured image for this Team Member", "custom-post-type-ui" ),
		"remove_featured_image" => esc_html__( "Remove featured image for this Team Member", "custom-post-type-ui" ),
		"use_featured_image" => esc_html__( "Use as featured image for this Team Member", "custom-post-type-ui" ),
		"archives" => esc_html__( "Team Member archives", "custom-post-type-ui" ),
		"insert_into_item" => esc_html__( "Insert into Team Member", "custom-post-type-ui" ),
		"uploaded_to_this_item" => esc_html__( "Upload to this Team Member", "custom-post-type-ui" ),
		"filter_items_list" => esc_html__( "Filter Team Members list", "custom-post-type-ui" ),
		"items_list_navigation" => esc_html__( "Team Members list navigation", "custom-post-type-ui" ),
		"items_list" => esc_html__( "Team Members list", "custom-post-type-ui" ),
		"attributes" => esc_html__( "Team Members attributes", "custom-post-type-ui" ),
		"name_admin_bar" => esc_html__( "Team Member", "custom-post-type-ui" ),
		"item_published" => esc_html__( "Team Member published", "custom-post-type-ui" ),
		"item_published_privately" => esc_html__( "Team Member published privately.", "custom-post-type-ui" ),
		"item_reverted_to_draft" => esc_html__( "Team Member reverted to draft.", "custom-post-type-ui" ),
		"item_trashed" => esc_html__( "Team Member trashed.", "custom-post-type-ui" ),
		"item_scheduled" => esc_html__( "Team Member scheduled", "custom-post-type-ui" ),
		"item_updated" => esc_html__( "Team Member updated.", "custom-post-type-ui" ),
		"template_name" => esc_html__( "Single Team Member: Team Member", "custom-post-type-ui" ),
		"parent_item_colon" => esc_html__( "Parent Team Member:", "custom-post-type-ui" ),
	];

	$args = [
		"label" => esc_html__( "Team Members", "custom-post-type-ui" ),
		"labels" => $labels,
		"description" => "",
		"public" => true,
		"publicly_queryable" => true,
		"show_ui" => true,
		"show_in_rest" => true,
		"rest_base" => "",
		"rest_controller_class" => "WP_REST_Posts_Controller",
		"rest_namespace" => "wp/v2",
		"has_archive" => false,
		"show_in_menu" => true,
		"show_in_nav_menus" => true,
		"delete_with_user" => false,
		"exclude_from_search" => false,
		"capability_type" => "post",
		"map_meta_cap" => true,
		"hierarchical" => false,
		"can_export" => true,
		"rewrite" => [ "slug" => "team-members", "with_front" => true ],
		"query_var" => true,
		"menu_icon" => "dashicons-groups",
		"supports" => [ "title", "editor", "thumbnail" ],
		"show_in_graphql" => false,
	];

	register_post_type( "team-members", $args );
}

add_action( 'init', 'cptui_register_my_cpts_team_members' );


function cptui_register_my_taxes_team_member_categories() {

	/**
	 * Taxonomy: Team Member Categories.
	 */

	$labels = [
		"name" => esc_html__( "Team Member Categories", "custom-post-type-ui" ),
		"singular_name" => esc_html__( "Team Member Category", "custom-post-type-ui" ),
		"menu_name" => esc_html__( "Team Member Categories", "custom-post-type-ui" ),
		"all_items" => esc_html__( "All Team Member Categories", "custom-post-type-ui" ),
		"edit_item" => esc_html__( "Edit Team Member Category", "custom-post-type-ui" ),
		"view_item" => esc_html__( "View Team Member Category", "custom-post-type-ui" ),
		"update_item" => esc_html__( "Update Team Member Category name", "custom-post-type-ui" ),
		"add_new_item" => esc_html__( "Add new Team Member Category", "custom-post-type-ui" ),
		"new_item_name" => esc_html__( "New Team Member Category name", "custom-post-type-ui" ),
		"parent_item" => esc_html__( "Parent Team Member Category", "custom-post-type-ui" ),
		"parent_item_colon" => esc_html__( "Parent Team Member Category:", "custom-post-type-ui" ),
		"search_items" => esc_html__( "Search Team Member Categories", "custom-post-type-ui" ),
		"popular_items" => esc_html__( "Popular Team Member Categories", "custom-post-type-ui" ),
		"separate_items_with_commas" => esc_html__( "Separate Team Member Categories with commas", "custom-post-type-ui" ),
		"add_or_remove_items" => esc_html__( "Add or remove Team Member Categories", "custom-post-type-ui" ),
		"choose_from_most_used" => esc_html__( "Choose from the most used Team Member Categories", "custom-post-type-ui" ),
		"not_found" => esc_html__( "No Team Member Categories found", "custom-post-type-ui" ),
		"no_terms" => esc_html__( "No Team Member Categories", "custom-post-type-ui" ),
		"items_list_navigation" => esc_html__( "Team Member Categories list navigation", "custom-post-type-ui" ),
		"items_list" => esc_html__( "Team Member Categories list", "custom-post-type-ui" ),
		"back_to_items" => esc_html__( "Back to Team Member Categories", "custom-post-type-ui" ),
		"name_field_description" => esc_html__( "The name is how it appears on your site.", "custom-post-type-ui" ),
		"parent_field_description" => esc_html__( "Assign a parent term to create a hierarchy. The term Jazz, for example, would be the parent of Bebop and Big Band.", "custom-post-type-ui" ),
		"slug_field_description" => esc_html__( "The slug is the URL-friendly version of the name. It is usually all lowercase and contains only letters, numbers, and hyphens.", "custom-post-type-ui" ),
		"desc_field_description" => esc_html__( "The description is not prominent by default; however, some themes may show it.", "custom-post-type-ui" ),
		"template_name" => esc_html__( "Team Member Category Archives", "custom-post-type-ui" ),
	];

	
	$args = [
		"label" => esc_html__( "Team Member Categories", "custom-post-type-ui" ),
		"labels" => $labels,
		"public" => true,
		"publicly_queryable" => true,
		"hierarchical" => false,
		"show_ui" => true,
		"show_in_menu" => true,
		"show_in_nav_menus" => true,
		"query_var" => true,
		"rewrite" => [ 'slug' => 'team-member-categories', 'with_front' => true, ],
		"show_admin_column" => true,
		"show_in_rest" => true,
		"show_tagcloud" => false,
		"rest_base" => "team-member-categories",
		"rest_controller_class" => "WP_REST_Terms_Controller",
		"rest_namespace" => "wp/v2",
		"show_in_quick_edit" => true,
		"sort" => false,
		"show_in_graphql" => false,
	];
	register_taxonomy( "team-member-categories", [ "team-members" ], $args );
}
add_action( 'init', 'cptui_register_my_taxes_team_member_categories' );