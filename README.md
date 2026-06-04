# Format Plugin

Custom WordPress plugin scaffold with activation hooks, settings page, and public/admin asset loading.

## Requirements

- WordPress 6.0+
- PHP 7.4+

## Installation

1. Copy this folder into your site’s `wp-content/plugins/` directory as `format-plugin`.
2. In **Plugins → Installed Plugins**, activate **Format Plugin**.
3. Open **Format Plugin** in the admin sidebar to configure options.

### Local development (DevKinsta / Local WP)

If you use a local site under `~/Local Sites/` or DevKinsta, symlink or copy the project:

```bash
ln -s /home/hitesh/format-plugin "/path/to/your/site/wp-content/plugins/format-plugin"
```

## Structure

```
format-plugin/
├── format-plugin.php          # Bootstrap & plugin header
├── uninstall.php
├── includes/                  # PHP classes
├── admin/                     # Admin UI assets & partials
├── public/                    # Front-end assets
└── languages/                 # Translation files (.pot / .mo)
```

## Development

Add features in `includes/` and register hooks via `Format_Plugin_Loader` in `class-format-plugin.php`.

## License

GPL-2.0-or-later
