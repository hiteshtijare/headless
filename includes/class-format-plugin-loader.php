<?php
/**
 * Registers and runs WordPress actions and filters.
 *
 * @package FormatPlugin
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Collects hooks and registers them in bulk.
 */
class Format_Plugin_Loader {

	/**
	 * @var array<int, array<string, mixed>>
	 */
	protected array $actions = array();

	/**
	 * @var array<int, array<string, mixed>>
	 */
	protected array $filters = array();

	/**
	 * Add an action hook.
	 *
	 * @param string               $hook          Hook name.
	 * @param object               $component     Object instance.
	 * @param string               $callback      Method name.
	 * @param int                  $priority      Priority.
	 * @param int                  $accepted_args Accepted argument count.
	 */
	public function add_action(
		string $hook,
		object $component,
		string $callback,
		int $priority = 10,
		int $accepted_args = 1
	): void {
		$this->actions = $this->add( $this->actions, $hook, $component, $callback, $priority, $accepted_args );
	}

	/**
	 * Add a filter hook.
	 *
	 * @param string               $hook          Hook name.
	 * @param object               $component     Object instance.
	 * @param string               $callback      Method name.
	 * @param int                  $priority      Priority.
	 * @param int                  $accepted_args Accepted argument count.
	 */
	public function add_filter(
		string $hook,
		object $component,
		string $callback,
		int $priority = 10,
		int $accepted_args = 1
	): void {
		$this->filters = $this->add( $this->filters, $hook, $component, $callback, $priority, $accepted_args );
	}

	/**
	 * @param array<int, array<string, mixed>> $hooks         Existing hooks.
	 * @param string                           $hook          Hook name.
	 * @param object                           $component     Object instance.
	 * @param string                           $callback      Method name.
	 * @param int                              $priority      Priority.
	 * @param int                              $accepted_args Accepted argument count.
	 * @return array<int, array<string, mixed>>
	 */
	private function add(
		array $hooks,
		string $hook,
		object $component,
		string $callback,
		int $priority,
		int $accepted_args
	): array {
		$hooks[] = array(
			'hook'          => $hook,
			'component'     => $component,
			'callback'      => $callback,
			'priority'      => $priority,
			'accepted_args' => $accepted_args,
		);

		return $hooks;
	}

	/**
	 * Register all collected hooks with WordPress.
	 */
	public function run(): void {
		foreach ( $this->filters as $hook ) {
			add_filter(
				$hook['hook'],
				array( $hook['component'], $hook['callback'] ),
				$hook['priority'],
				$hook['accepted_args']
			);
		}

		foreach ( $this->actions as $hook ) {
			add_action(
				$hook['hook'],
				array( $hook['component'], $hook['callback'] ),
				$hook['priority'],
				$hook['accepted_args']
			);
		}
	}
}
