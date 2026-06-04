<?php
/**
 * Plugin Name:       Format Plugin
 * Plugin URI:        https://example.com/format-plugin
 * Description:       Custom WordPress plugin scaffold for formatting and site extensions.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            Your Name
 * Author URI:        https://example.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       format-plugin
 * Domain Path:       /languages
 *
 * @package FormatPlugin
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'FORMAT_PLUGIN_VERSION', '1.0.0' );
define( 'FORMAT_PLUGIN_FILE', __FILE__ );
define( 'FORMAT_PLUGIN_PATH', plugin_dir_path( __FILE__ ) );
define( 'FORMAT_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
define( 'FORMAT_PLUGIN_BASENAME', plugin_basename( __FILE__ ) );

require_once FORMAT_PLUGIN_PATH . 'includes/class-format-plugin.php';

/**
 * Runs on plugin activation.
 */
function format_plugin_activate(): void {
	require_once FORMAT_PLUGIN_PATH . 'includes/class-format-plugin-activator.php';
	Format_Plugin_Activator::activate();
}

/**
 * Runs on plugin deactivation.
 */
function format_plugin_deactivate(): void {
	require_once FORMAT_PLUGIN_PATH . 'includes/class-format-plugin-deactivator.php';
	Format_Plugin_Deactivator::deactivate();
}

register_activation_hook( __FILE__, 'format_plugin_activate' );
register_deactivation_hook( __FILE__, 'format_plugin_deactivate' );

/**
 * Boot the plugin.
 */
function format_plugin_run(): void {
	$plugin = new Format_Plugin();
	$plugin->run();
}

format_plugin_run();
