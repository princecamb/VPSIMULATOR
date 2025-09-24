/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["vpsimulator/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
