<?php
/**
 * Fired during plugin activation.
 *
 * @package FormatPlugin
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Activation logic.
 */
class Format_Plugin_Activator {

	/**
	 * Run on activation.
	 */
	public static function activate(): void {
		$defaults = array(
			'enabled' => true,
		);

		if ( false === get_option( 'format_plugin_settings' ) ) {
			add_option( 'format_plugin_settings', $defaults );
		}

		flush_rewrite_rules();
	}
}
