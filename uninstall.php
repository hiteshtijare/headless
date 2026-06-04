<?php
/**
 * Fired when the plugin is uninstalled.
 *
 * @package FormatPlugin
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

delete_option( 'format_plugin_settings' );
