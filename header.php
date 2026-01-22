<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<?php
	$overlay_logo_id = get_theme_mod( 'foxtrot_overlay_logo' );
	$header_minimal	 = get_post_meta( get_the_ID(), '_foxtrot_header_minimal', true );
	$header_overlay  = get_post_meta( get_the_ID(), '_foxtrot_header_overlay', true );
	$site_name       = get_bloginfo( 'name' );
?>

<header class="site-header">
	<div class="site-header__inner">

		<?php if( $header_minimal || is_404() ): ?>

			<div class="header-branding">
				<?php if ( has_custom_logo() ) : ?>
					<?php the_custom_logo(); ?>
				<?php else : ?>
					<a href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
						<span class="site-title"><?php echo esc_html( $site_name ); ?></span>
					</a>
				<?php endif; ?>
			</div>

		<?php else: ?>

			<div class="header-branding">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
					<?php if ( $header_overlay && $overlay_logo_id ) : ?>
						<!-- Overlay Logo -->
						<img class="custom-logo custom-logo-overlay" src="<?php echo esc_url( wp_get_attachment_image_url( $overlay_logo_id, 'full' ) ); ?>" alt="<?php echo esc_attr( $site_name ); ?>" />
					
					<?php elseif ( has_custom_logo() ) : ?>
						<!-- Standard Logo Image Only (No Wrapper) -->
						<?php 
							$custom_logo_id = get_theme_mod( 'custom_logo' );
							echo wp_get_attachment_image( $custom_logo_id, 'full', false, array( 'class' => 'custom-logo' ) ); 
						?>

					<?php else : ?>
						<!-- Text Fallback -->
						<span class="site-title"><?php echo esc_html( $site_name ); ?></span>
					<?php endif; ?>
				</a>
			</div>
			
			<!-- Desktop Menu (Hidden on Mobile) -->
			<div class="header-nav-desktop">
				<?php
				wp_nav_menu( array(
					'theme_location' => 'primary',
					'menu_id'        => 'primary-menu',
					'container'      => false,
					'fallback_cb'    => '__return_false',
					'depth'          => 0,
				) );
				?>
			</div>

			<!-- Actions (Button + Toggle) -->
			<div class="header-actions">
				<!-- Primary Button -->
				<a href="/book-a-consultation/" class="btn btn-primary">
					<?php esc_html_e( 'Book a consultation', 'foxtrot' ); ?>
				</a>

				<!-- Mobile Toggle -->
				<button class="mobile-toggle" aria-label="Toggle Navigation">
					<span></span>
					<span></span>
					<span></span>
				</button>
			</div>

		<?php endif; ?>

	</div>
</header>

<!-- Offcanvas Mobile Drawer -->
<div class="offcanvas-menu">
	<div class="offcanvas-inner">
		
		<button class="offcanvas-close" aria-label="Close Menu">&times;</button>
		<div class="logo-container">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
				<?php if( has_custom_logo() ): ?>
					<?php the_custom_logo(); ?>
				<?php else : ?>
					<span class="site-title"><?php echo esc_html( $site_name ); ?></span>
				<?php endif; ?>
			</a>
		</div>
		<nav class="mobile-navigation">
			<?php
			wp_nav_menu( array(
				'theme_location' => 'primary',
				'container'      => false,
				'fallback_cb'    => '__return_false',
			) );
			?>
		</nav>

		<div class="btn-container">
			<a href="/book-a-consultation/" class="wp-block-button__link">
				<?php esc_html_e( 'Book a consultation', 'foxtrot' ); ?>
			</a>
		</div>
		
	</div>
</div>
<!-- Overlay background for when menu is open -->
<div class="offcanvas-backdrop"></div>

<div id="content" class="site-content">