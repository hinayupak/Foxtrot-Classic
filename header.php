<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="site-header">
	<div class="container">
		<div class="site-header__inner">
			
			<!-- 1. Left: Branding -->
			<div class="header-branding">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
					<?php if ( has_custom_logo() ) : ?>
						<?php the_custom_logo(); ?>
					<?php else : ?>
						<span class="site-title"><?php bloginfo( 'name' ); ?></span>
					<?php endif; ?>
				</a>
			</div>
			
			<!-- 2. Middle: Desktop Menu (Hidden on Mobile) -->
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

			<!-- 3. Right: Actions (Button + Toggle) -->
			<div class="header-actions">
				<!-- Primary Button -->
				<a href="#contact" class="btn btn-primary">
					<?php esc_html_e( 'Get Started', 'foxtrot' ); ?>
				</a>

				<!-- Mobile Toggle (Visible on Mobile only) -->
				<button class="mobile-toggle" aria-label="Toggle Navigation">
					<span></span>
					<span></span>
					<span></span>
				</button>
			</div>

		</div>
	</div>
</header>

<!-- Offcanvas Mobile Drawer -->
<div class="offcanvas-menu">
	<div class="offcanvas-inner">
		<button class="offcanvas-close" aria-label="Close Menu">&times;</button>
		<nav class="mobile-navigation">
			<?php
			wp_nav_menu( array(
				'theme_location' => 'primary',
				'container'      => false,
				'fallback_cb'    => '__return_false',
			) );
			?>
		</nav>
	</div>
</div>
<!-- Overlay background for when menu is open -->
<div class="offcanvas-backdrop"></div>

<div id="content" class="site-content">