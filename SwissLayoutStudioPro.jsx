/*
 * Swiss Layout Studio Pro v1.0.0
 * Production Modular Entry Point for Adobe After Effects (CC 2018+)
 * Author: MR-TRADER-co (https://github.com/MR-TRADER-co)
 * Repository: https://github.com/MR-TRADER-co/swiss-layout-studio-pro
 * License: MIT | Copyright (c) 2026 MR-TRADER-co
 * Strict ECMAScript 3 (ES3) | Closed-Scope //@include Architecture
 */
(function(thisObj) {
    var SwissStudio = {
        version: "1.0.0",
        thisObj: thisObj
    };

    //@include "(SwissGrid_Modules)/01_polyfills_utils.jsxinc"
    //@include "(SwissGrid_Modules)/02_config_storage.jsxinc"
    //@include "(SwissGrid_Modules)/03_geometry_core.jsxinc"
    //@include "(SwissGrid_Modules)/04_grids_classic.jsxinc"
    //@include "(SwissGrid_Modules)/05_grids_media_cinema.jsxinc"
    //@include "(SwissGrid_Modules)/06_grids_advanced.jsxinc"
    //@include "(SwissGrid_Modules)/06b_grids_stylized.jsxinc"
    //@include "(SwissGrid_Modules)/07_expressions_ae.jsxinc"
    //@include "(SwissGrid_Modules)/07b_render_styling.jsxinc"
    //@include "(SwissGrid_Modules)/08_snap_presets.jsxinc"
    //@include "(SwissGrid_Modules)/09_ui_controller.jsxinc"

    // KBar / headless command check before launching UI
    try {
        if (!SwissStudio.AEAdapter.tryRunHeadlessCommand(thisObj)) {
            SwissStudio.UIController.init(thisObj);
        }
    } catch (fatalErr) {
        if (SwissStudio.Logger) {
            SwissStudio.Logger.error("ENTRYPOINT", "Unhandled startup error", fatalErr);
        }
        alert("Swiss Layout Studio Pro Error:\n" + fatalErr.toString() +
              (SwissStudio.Logger ? ("\n\nLog: " + SwissStudio.Logger.getLogPath()) : ""));
    }
})(this);
