import {
  confirmItemChange
} from "./chunk-I7FF7CU7.js";
import "./chunk-YMSLEYPF.js";
import {
  authorisedAdminGuard
} from "./chunk-JN4PAJZE.js";
import "./chunk-MNUUZ7A5.js";
import "./chunk-3FV4IYV2.js";
import "./chunk-7IWEKDQ7.js";
import "./chunk-2ULLNPDE.js";
import "./chunk-3LEOF4YV.js";
import "./chunk-XCGD35EN.js";
import "./chunk-ZQCGAG5H.js";
import "./chunk-KKZJTZNE.js";
import "./chunk-GHADS22E.js";
import "./chunk-OTF7M54K.js";
import "./chunk-SPYPJVZM.js";
import "./chunk-NH77SELP.js";
import "./chunk-6SNQLZ3Q.js";
import "./chunk-AWXRCAV3.js";
import "./chunk-RLM3T7XG.js";
import "./chunk-644V7FIB.js";
import "./chunk-RICEPD7D.js";
import "./chunk-SS35FG4L.js";
import "./chunk-RQBZITXC.js";

// src/app/modules/modules.routes.ts
var ROUTES = [
  {
    path: ":id",
    canDeactivate: [confirmItemChange],
    loadComponent: () => import("./chunk-RUKL33UB.js").then((m) => m.ModulesComponent),
    children: [
      {
        path: "about",
        loadComponent: () => import("./chunk-N7PQCO4M.js").then(
          (m) => m.ModuleAboutComponent
        )
      },
      {
        path: "systems",
        loadComponent: () => import("./chunk-2OOOODM6.js").then(
          (m) => m.ModuleSystemsComponent
        )
      },
      {
        path: "extend/:id",
        loadComponent: () => import("./chunk-6VZ57DUP.js").then(
          (m) => m.ExtensionOutletComponent
        )
      },
      {
        path: "history",
        canActivate: [authorisedAdminGuard],
        loadComponent: () => import("./chunk-SDMDEWQ7.js").then(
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
//# debugId=3397ae59-f925-59aa-a681-8d1dcb7be16c
//# sourceMappingURL=chunk-FXRT7JYS.js.map
