import {
  confirmItemChange
} from "./chunk-I7FF7CU7.js";
import "./chunk-YMSLEYPF.js";
import "./chunk-2ULLNPDE.js";
import "./chunk-XCGD35EN.js";
import "./chunk-SPYPJVZM.js";
import "./chunk-NH77SELP.js";
import "./chunk-6SNQLZ3Q.js";
import "./chunk-AWXRCAV3.js";
import "./chunk-RLM3T7XG.js";
import "./chunk-644V7FIB.js";
import "./chunk-RICEPD7D.js";
import "./chunk-SS35FG4L.js";
import "./chunk-RQBZITXC.js";

// src/app/drivers/drivers.routes.ts
var ROUTES = [
  {
    path: ":id",
    canDeactivate: [confirmItemChange],
    loadComponent: () => import("./chunk-DRCWBLHV.js").then((m) => m.DriversComponent),
    children: [
      {
        path: "about",
        loadComponent: () => import("./chunk-KEWZURO2.js").then(
          (m) => m.DriverAboutComponent
        )
      },
      {
        path: "docs",
        loadComponent: () => import("./chunk-DEFCR2BI.js").then(
          (m) => m.DriverDocsComponent
        )
      },
      {
        path: "modules",
        loadComponent: () => import("./chunk-VVCG2VXP.js").then(
          (m) => m.DriverModulesComponent
        )
      },
      {
        path: "extend/:id",
        loadComponent: () => import("./chunk-FHQ5KH7M.js").then(
          (m) => m.ExtensionOutletComponent
        )
      },
      {
        path: "history",
        loadComponent: () => import("./chunk-PCE2HYA2.js").then(
          (m) => m.SettingsHistoryViewComponent
        )
      },
      { path: "**", redirectTo: "about" }
    ]
  },
  { path: "**", redirectTo: "-" }
];
export {
  ROUTES
};
//# debugId=c403e6d6-cad3-5216-81de-6284e5287f18
//# sourceMappingURL=chunk-NIAEHJDX.js.map
