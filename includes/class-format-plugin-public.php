<?php
/**
 * Public-facing functionality.
 *
 * @package FormatPlugin
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Front-end hooks.
 */
class Format_Plugin_Public {

	/**
	 * @var string Plugin slug.
	 */
	private string $plugin_name;

	/**
	 * @var string Plugin version.
	 */
	private string $version;

	public function __construct( string $plugin_name, string $version ) {
		$this->plugin_name = $plugin_name;
		$this->version     = $version;
	}

	/**
	 * Whether plugin features are enabled.
	 */
	private function is_enabled(): bool {
		$settings = get_option( 'format_plugin_settings', array( 'enabled' => true ) );

		return ! empty( $settings['enabled'] );
	}

	/**
	 * Enqueue public styles and scripts when enabled.
	 */
	public function enqueue_assets(): void {
		if ( ! $this->is_enabled() ) {
			return;
		}

		wp_enqueue_style(
			$this->plugin_name,
			FORMAT_PLUGIN_URL . 'public/css/format-plugin-public.css',
			array(),
			$this->version
		);

		wp_enqueue_script(
			$this->plugin_name,
			FORMAT_PLUGIN_URL . 'public/js/format-plugin-public.js',
			array(),
			$this->version,
			true
		);
	}
}
