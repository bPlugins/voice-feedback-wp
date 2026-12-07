const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const { Compilation, sources } = require('webpack');

/**
 * WordPress.org compliance for the compiled files:
 * - Remove the Google Fonts @import that the shared bpl-tools admin styles add
 *   (no third-party request from the admin dashboard).
 * - Remove the shared rule that hides every admin notice (incl. other plugins').
 * - Add the ABSPATH guard to the generated *.asset.php files.
 */
class BplvfCompliancePlugin {
	apply(compiler) {
		compiler.hooks.thisCompilation.tap('BplvfCompliancePlugin', (compilation) => {
			compilation.hooks.processAssets.tap(
				{ name: 'BplvfCompliancePlugin', stage: Compilation.PROCESS_ASSETS_STAGE_REPORT },
				(assets) => {
					Object.keys(assets).forEach((file) => {
						const original = assets[file].source().toString();
						let updated = original;

						if (file.endsWith('.css')) {
							updated = updated
								.replace(/@import\s+url\(\s*["']?https?:\/\/fonts\.googleapis\.com[^)]*\)\s*;?/g, '')
								.replace(/(^|\})([^{}]*\.fs_notice_board[^{}]*)\{[^}]*\}/g, '$1');
						}

						if (file.endsWith('.asset.php') && !updated.includes('ABSPATH')) {
							updated = updated.replace(/^<\?php\s*/, "<?php if ( ! defined( 'ABSPATH' ) ) { exit; } ");
						}

						if (updated !== original) {
							compilation.updateAsset(file, new sources.RawSource(updated));
						}
					});
				}
			);
		});
	}
}

const plugins = defaultConfig.plugins.filter((p) => {
	if (
		Object.values(p).length === 2 &&
		Object.values(p)?.[1]['filename'] &&
		Object.values(p)?.[1]['filename'] === '[name]-rtl.css'
	) {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		settings: './src/admin-pages/SettingsPage/settingsPage.js',
		'all-feedbacks':
			'./src/admin-pages/AllVoiceFeedback/allVoiceFeedback.js',
		'user-feedback': './src/admin-pages/UsersFeedbacks/usersFeedbacks.js',
		'admin-dashboard': './src/admin-dashboard/admin.js',
		'global-voice-feedback':
			'./src/admin-pages/SettingsPage/settingsPage.js',
		'feedback-settings':
			'./src/admin-pages/FeedbackSettings/feedbackSettings.js',
	},
	plugins: [...plugins, new ESLintPlugin(), new BplvfCompliancePlugin()],
	optimization: {},
};
