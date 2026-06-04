<?php
/**
 * Fired during plugin deactivation.
 *
 * @package FormatPlugin
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Deactivation logic.
 */
class Format_Plugin_Deactivator {

	/**
	 * Run on deactivation.
	 */
	public static function deactivate(): void {
		flush_rewrite_rules();
	}
}
