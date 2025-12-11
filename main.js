/**
 * Базовый шаблон плагина для Lampa
 * Замените [PLUGIN_NAME] на название вашего плагина
 */

(function () {
	'use strict';

	function startPlugin() {
		// Проверка на дублирование плагина
		window.plugin_lampa_ext_ready = true;

		function add() {

			Lampa.Listener.follow('full', function (e) {
				console.log('Плагин lampa_ext :: full [' + e.type + ']', e.data);

			});
			Lampa.Listener.follow('player', function (e) {
				console.log('Плагин lampa_ext :: player [' + e.type + ']', e.data);
			});

			Lampa.Listener.follow('app', function (e) {
				console.log('Плагин lampa_ext :: app [' + e.type + ']', e.data);
			});

			Lampa.Listener.follow('full', function (e) {

			});


		}

		if (window.appready) {
			add();
		} else {
			Lampa.Listener.follow('app', function (e) {
				if (e.type == 'ready') {
					add();
				}
			});
		}
	}

	if (!window.plugin_lampa_ext_ready) {
		startPlugin();
	}

})();