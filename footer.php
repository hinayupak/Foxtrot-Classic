</div><!-- #content -->

<?php
	// Page specific attributes
	$footer_minimal = get_post_meta( get_queried_object_id(), '_foxtrot_footer_minimal', true );

	// Global attributes
	$facebook  = get_theme_mod( 'foxtrot_social_facebook' );
	$linkedin  = get_theme_mod( 'foxtrot_social_linkedin' );
	$instagram = get_theme_mod( 'foxtrot_social_instagram' );

	// is 404
	$is_404 = is_404();

	// 
	$footer_class = $footer_minimal ||  $is_404 ? 'footer-minimal' : '';
?>

<footer class="site-footer <?php echo $footer_class; ?>">
	<div class="inner">

		<?php if( !$footer_minimal && !$is_404 ): ?>

			<div class="row row-1">
				<div class="col">
					<a href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
						<?php if ( has_custom_logo() ) : ?>
							<?php the_custom_logo(); ?>
						<?php else : ?>
							<span class="site-title"><?php echo esc_html( $site_name ); ?></span>
						<?php endif; ?>
					</a>
				</div>
				<div class="col">
					<div class="social-buttons">
						<?php
							if ( $instagram ) {
								echo '<a href="' . esc_url( $instagram ) . '" target="_blank" rel="noopener" class="social-btn"><svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none"><path d="M10.132 0C11.1655 0.00275611 11.6901 0.00826833 12.143 0.0211302L12.3213 0.0275611C12.527 0.0349107 12.7301 0.0440977 12.9754 0.0551222C13.9529 0.101057 14.6199 0.2554 15.2051 0.482319C15.8114 0.71567 16.3222 1.0317 16.833 1.54158C17.3004 2.00069 17.6619 2.55627 17.8923 3.16953C18.1192 3.75474 18.2735 4.42172 18.3195 5.40014C18.3305 5.64452 18.3397 5.84755 18.347 6.05426L18.3525 6.23249C18.3663 6.68449 18.3718 7.20907 18.3737 8.24261L18.3746 8.92796V10.1315C18.3768 10.8016 18.3698 11.4717 18.3535 12.1416L18.348 12.3198C18.3406 12.5265 18.3314 12.7296 18.3204 12.9739C18.2745 13.9524 18.1183 14.6184 17.8923 15.2045C17.6619 15.8178 17.3004 16.3734 16.833 16.8325C16.3739 17.2998 15.8183 17.6613 15.2051 17.8918C14.6199 18.1187 13.9529 18.273 12.9754 18.319L12.3213 18.3465L12.143 18.352C11.6901 18.3649 11.1655 18.3713 10.132 18.3732L9.44663 18.3741H8.24405C7.57364 18.3764 6.90322 18.3694 6.23301 18.3529L6.05478 18.3474C5.83669 18.3392 5.61865 18.3297 5.40066 18.319C4.42316 18.273 3.75618 18.1187 3.17005 17.8918C2.55712 17.6612 2.00187 17.2997 1.54303 16.8325C1.07536 16.3735 0.713537 15.8179 0.482842 15.2045C0.255922 14.6193 0.10158 13.9524 0.0556447 12.9739L0.0280836 12.3198L0.0234902 12.1416C0.00655489 11.4717 -0.0011018 10.8016 0.000522556 10.1315V8.24261C-0.00202032 7.57251 0.00471756 6.9024 0.0207341 6.23249L0.027165 6.05426C0.0345146 5.84755 0.0437016 5.64452 0.0547261 5.40014C0.100661 4.42172 0.255003 3.75566 0.481923 3.16953C0.713156 2.55602 1.07561 2.00042 1.54394 1.54158C2.00252 1.07447 2.55745 0.712982 3.17005 0.482319C3.75618 0.2554 4.42224 0.101057 5.40066 0.0551222C5.64504 0.0440977 5.84899 0.0349107 6.05478 0.0275611L6.23301 0.0220488C6.90292 0.00572601 7.57303 -0.00131806 8.24313 0.000918637L10.132 0ZM9.18756 4.59352C7.96928 4.59352 6.8009 5.07748 5.93945 5.93893C5.078 6.80038 4.59404 7.96876 4.59404 9.18704C4.59404 10.4053 5.078 11.5737 5.93945 12.4351C6.8009 13.2966 7.96928 13.7806 9.18756 13.7806C10.4058 13.7806 11.5742 13.2966 12.4357 12.4351C13.2971 11.5737 13.7811 10.4053 13.7811 9.18704C13.7811 7.96876 13.2971 6.80038 12.4357 5.93893C11.5742 5.07748 10.4058 4.59352 9.18756 4.59352ZM9.18756 6.43093C9.5495 6.43086 9.9079 6.50209 10.2423 6.64055C10.5767 6.779 10.8806 6.98196 11.1366 7.23785C11.3925 7.49373 11.5956 7.79753 11.7342 8.13189C11.8727 8.46626 11.9441 8.82464 11.9441 9.18658C11.9442 9.54851 11.873 9.90692 11.7345 10.2413C11.5961 10.5757 11.3931 10.8796 11.1372 11.1356C10.8813 11.3915 10.5775 11.5946 10.2432 11.7332C9.9088 11.8717 9.55042 11.9431 9.18848 11.9431C8.45751 11.9431 7.75648 11.6528 7.23961 11.1359C6.72274 10.619 6.43237 9.918 6.43237 9.18704C6.43237 8.45607 6.72274 7.75504 7.23961 7.23817C7.75648 6.7213 8.45751 6.43093 9.18848 6.43093M14.0117 3.21546C13.7071 3.21546 13.415 3.33645 13.1996 3.55182C12.9843 3.76718 12.8633 4.05927 12.8633 4.36384C12.8633 4.66841 12.9843 4.96051 13.1996 5.17587C13.415 5.39123 13.7071 5.51222 14.0117 5.51222C14.3162 5.51222 14.6083 5.39123 14.8237 5.17587C15.0391 4.96051 15.1601 4.66841 15.1601 4.36384C15.1601 4.05927 15.0391 3.76718 14.8237 3.55182C14.6083 3.33645 14.3162 3.21546 14.0117 3.21546Z" fill="#F8CF48"/></svg></a>';
							}

							if ( $linkedin ) {
								echo '<a href="' . esc_url( $linkedin ) . '" target="_blank" rel="noopener" class="social-btn"><svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 19 19" fill="none"><path d="M4.08333 2.04167C4.08333 3.12579 3.35854 4.05883 2.04065 4.05883C0.800333 4.05883 0 3.17888 0 2.09475C0 0.982042 0.775833 0 2.04167 0C3.3075 0 4.05883 0.928958 4.08333 2.04167ZM0 18.375V5.10417H4.08333V18.375H0ZM6.125 9.64075C6.125 8.06356 6.07294 6.74567 6.02087 5.60744H9.68975L9.87146 7.36633H9.94904C10.4656 6.53844 11.7314 5.32467 13.8507 5.32467C16.4354 5.32467 18.375 7.05498 18.375 10.778V18.375H14.2917V11.3711C14.2917 9.74385 13.672 8.50252 12.25 8.50252C11.1659 8.50252 10.6228 9.38044 10.338 10.1042C10.2339 10.3635 10.2083 10.7249 10.2083 11.0873V18.375H6.125V9.64075Z" fill="#F8CF48"/></svg></a>';
							}

							if ( $facebook ) {
								echo '<a href="' . esc_url( $facebook ) . '" target="_blank" rel="noopener" class="social-btn"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="19" viewBox="0 0 11 19" fill="none"><path d="M7.3671 0C6.13342 0 4.95027 0.490613 4.07793 1.36391C3.20559 2.23721 2.71552 3.42165 2.71552 4.65668V7.24931H0.226293C0.10158 7.24931 0 7.35 0 7.47586V10.8991C0 11.024 0.100575 11.1257 0.226293 11.1257H2.71552V18.1485C2.71552 18.2733 2.81609 18.375 2.94181 18.375H6.36135C6.48606 18.375 6.58764 18.2743 6.58764 18.1485V11.1257H9.099C9.20259 11.1257 9.2931 11.0552 9.31825 10.9545L10.1731 7.53123C10.1815 7.49783 10.1822 7.46294 10.1752 7.42923C10.1681 7.39552 10.1534 7.36387 10.1323 7.33668C10.1111 7.3095 10.0841 7.2875 10.0532 7.27236C10.0222 7.25722 9.98829 7.24934 9.95388 7.24931H6.58764V4.65668C6.58764 4.55421 6.60781 4.45274 6.64698 4.35807C6.68615 4.2634 6.74356 4.17737 6.81594 4.10492C6.88832 4.03246 6.97425 3.97498 7.06881 3.93577C7.16338 3.89655 7.26474 3.87637 7.3671 3.87637H9.98204C10.1068 3.87637 10.2083 3.77568 10.2083 3.64983V0.226541C10.2083 0.101692 10.1078 0 9.98204 0H7.3671Z" fill="#F8CF48"/></svg></a>'; 
							}
						?>
					</div>
				</div>
			</div>

			<hr class="divider">

			<div class="row row-2">
				<div class="col col-1">
					<div class="row menus-vertical">
						<div class="col">
							<h5>For clients</h5>
							<div class="footer-nav footer-nav-1">
								<?php
								wp_nav_menu( array(
									'theme_location' => 'footer-1',
									'menu_id'        => 'footer-1',
									'container'      => false,
									'fallback_cb'    => '__return_false',
									'depth'          => 0,
								) );
								?>
							</div>
						</div>
						<div class="col">
							<h5>Company</h5>
							<div class="footer-nav footer-nav-2">
								<?php
								wp_nav_menu( array(
									'theme_location' => 'footer-2',
									'menu_id'        => 'footer-2',
									'container'      => false,
									'fallback_cb'    => '__return_false',
									'depth'          => 0,
								) );
								?>
							</div>
						</div>
						<div class="col">
							<?php
								$email = get_theme_mod( 'foxtrot_site_email' );
								$phone = get_theme_mod( 'foxtrot_site_phone' );
							?>

							<?php if($email || $phone): ?>
								<div class="footer-links">

									<?php if($email): ?>
										<div class="link">
											<label>Email:</label>
											<a href="mailto:<?php echo esc_attr( $email ); ?>"><?php echo esc_attr( $email ); ?></a>
										</div>
									<?php endif; ?>

									<?php if($phone): ?>
										<div class="link">
											<label>Phone:</label>
											<a href="tel:<?php echo esc_attr( preg_replace( '/\s+/', '', $phone ) ); ?>"><?php echo esc_attr( $phone ); ?></a>
										</div>
									<?php endif; ?>

								</div>
							<?php endif; ?>
						</div>
					</div>
				</div>
				<div class="col col-2">
					<div class="footer-subscribe">
						<div class="subscribe-text">
							Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
						</div>
						<div class="subscribe-container gform-bg-white">
							<?php echo do_shortcode( '[gravityform id="1" title="false" ajax="true"]' ); ?>
						</div>
					</div>
				</div>
			</div>

		<?php endif; ?>

		<div class="row row-3">
			<div class="col">
				<div class="site-info">
					&copy; <?php echo date( 'Y' ); ?> <?php bloginfo( 'name' ); ?> - All rights reserved
				</div>
			</div>
			<div class="col">
				<div class="menus-horizontal">
					<div class="footer-nav footer-nav-3">
						<?php
						wp_nav_menu( array(
							'theme_location' => 'footer-3',
							'menu_id'        => 'footer-3',
							'container'      => false,
							'fallback_cb'    => '__return_false',
							'depth'          => 0,
						) );
						?>
					</div>
				</div>
			</div>
		</div>

	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>