<?php
/**
 * Admin-specific functionality.
 *
 * @package FormatPlugin
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Admin area hooks and settings.
 */
class Format_Plugin_Admin {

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
	 * Register top-level admin menu.
	 */
	public function register_menu(): void {
		add_menu_page(
			__( 'Format Plugin', 'format-plugin' ),
			__( 'Format Plugin', 'format-plugin' ),
			'manage_options',
			$this->plugin_name,
			array( $this, 'render_settings_page' ),
			'dashicons-editor-textcolor',
			80
		);
	}

	/**
	 * Register settings and fields.
	 */
	public function register_settings(): void {
		register_setting(
			'format_plugin_settings_group',
			'format_plugin_settings',
			array(
				'type'              => 'array',
				'sanitize_callback' => array( $this, 'sanitize_settings' ),
				'default'           => array( 'enabled' => true ),
			)
		);

		add_settings_section(
			'format_plugin_main',
			__( 'General', 'format-plugin' ),
			array( $this, 'render_section_description' ),
			$this->plugin_name
		);

		add_settings_field(
			'format_plugin_enabled',
			__( 'Enable plugin', 'format-plugin' ),
			array( $this, 'render_enabled_field' ),
			$this->plugin_name,
			'format_plugin_main'
		);
	}

	/**
	 * @param array<string, mixed> $input Raw settings input.
	 * @return array<string, mixed>
	 */
	public function sanitize_settings( array $input ): array {
		return array(
			'enabled' => ! empty( $input['enabled'] ),
		);
	}

	/**
	 * Section intro text.
	 */
	public function render_section_description(): void {
		echo '<p>' . esc_html__( 'Configure Format Plugin options below.', 'format-plugin' ) . '</p>';
	}

	/**
	 * Enabled checkbox field.
	 */
	public function render_enabled_field(): void {
		$settings = get_option( 'format_plugin_settings', array( 'enabled' => true ) );
		$checked  = ! empty( $settings['enabled'] ) ? 'checked="checked"' : '';

		printf(
			'<label><input type="checkbox" name="format_plugin_settings[enabled]" value="1" %1$s /> %2$s</label>',
			$checked, // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			esc_html__( 'Run plugin features on the front end', 'format-plugin' )
		);
	}

	/**
	 * Render settings page.
	 */
	public function render_settings_page(): void {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}

		require FORMAT_PLUGIN_PATH . 'admin/partials/format-plugin-admin-display.php';
	}

	/**
	 * Enqueue admin styles and scripts.
	 *
	 * @param string $hook_suffix Current admin page hook suffix.
	 */
	public function enqueue_assets( string $hook_suffix ): void {
		if ( 'toplevel_page_' . $this->plugin_name !== $hook_suffix ) {
			return;
		}

		wp_enqueue_style(
			$this->plugin_name,
			FORMAT_PLUGIN_URL . 'admin/css/format-plugin-admin.css',
			array(),
			$this->version
		);

		wp_enqueue_script(
			$this->plugin_name,
			FORMAT_PLUGIN_URL . 'admin/js/format-plugin-admin.js',
			array(),
			$this->version,
			true
		);
	}
}
