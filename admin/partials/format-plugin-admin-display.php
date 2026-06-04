<?php
/**
 * Admin settings page markup.
 *
 * @package FormatPlugin
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<div class="wrap format-plugin-admin">
	<h1><?php echo esc_html( get_admin_page_title() ); ?></h1>
	<form action="options.php" method="post">
		<?php
		settings_fields( 'format_plugin_settings_group' );
		do_settings_sections( 'format-plugin' );
		submit_button();
		?>
	</form>
</div>
