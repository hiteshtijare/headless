<?php
/**
 * Core plugin class.
 *
 * @package FormatPlugin
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once FORMAT_PLUGIN_PATH . 'includes/class-format-plugin-loader.php';
require_once FORMAT_PLUGIN_PATH . 'includes/class-format-plugin-admin.php';
require_once FORMAT_PLUGIN_PATH . 'includes/class-format-plugin-public.php';

/**
 * Orchestrates plugin hooks and dependencies.
 */
class Format_Plugin {

	/**
	 * Hook loader.
	 *
	 * @var Format_Plugin_Loader
	 */
	protected Format_Plugin_Loader $loader;

	/**
	 * Plugin identifier.
	 *
	 * @var string
	 */
	protected string $plugin_name = 'format-plugin';

	/**
	 * Plugin version.
	 *
	 * @var string
	 */
	protected string $version = FORMAT_PLUGIN_VERSION;

	public function __construct() {
		$this->load_dependencies();
		$this->set_locale();
		$this->define_admin_hooks();
		$this->define_public_hooks();
	}

	/**
	 * Load required class files.
	 */
	private function load_dependencies(): void {
		$this->loader = new Format_Plugin_Loader();
	}

	/**
	 * Register text domain for translations.
	 */
	private function set_locale(): void {
		$this->loader->add_action(
			'plugins_loaded',
			$this,
			'load_plugin_textdomain'
		);
	}

	/**
	 * Load plugin translations.
	 */
	public function load_plugin_textdomain(): void {
		load_plugin_textdomain(
			'format-plugin',
			false,
			dirname( FORMAT_PLUGIN_BASENAME ) . '/languages/'
		);
	}

	/**
	 * Register admin-facing hooks.
	 */
	private function define_admin_hooks(): void {
		$admin = new Format_Plugin_Admin( $this->plugin_name, $this->version );

		$this->loader->add_action( 'admin_menu', $admin, 'register_menu' );
		$this->loader->add_action( 'admin_init', $admin, 'register_settings' );
		$this->loader->add_action( 'admin_enqueue_scripts', $admin, 'enqueue_assets' );
	}

	/**
	 * Register public-facing hooks.
	 */
	private function define_public_hooks(): void {
		$public = new Format_Plugin_Public( $this->plugin_name, $this->version );

		$this->loader->add_action( 'wp_enqueue_scripts', $public, 'enqueue_assets' );
	}

	/**
	 * Execute registered hooks.
	 */
	public function run(): void {
		$this->loader->run();
	}

	/**
	 * @return string Plugin slug.
	 */
	public function get_plugin_name(): string {
		return $this->plugin_name;
	}

	/**
	 * @return Format_Plugin_Loader Hook loader instance.
	 */
	public function get_loader(): Format_Plugin_Loader {
		return $this->loader;
	}

	/**
	 * @return string Plugin version.
	 */
	public function get_version(): string {
		return $this->version;
	}
}
