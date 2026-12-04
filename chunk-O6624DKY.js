import {
  authorisedAdminGuard
} from "./chunk-XM55GFC4.js";
import "./chunk-2CZUYVUG.js";
import "./chunk-CU5HFOKI.js";
import "./chunk-SBKLZZRV.js";
import "./chunk-HS2B2TZM.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-Q6KFFB4M.js";
import "./chunk-W43E54A2.js";
import "./chunk-EHHKZA4U.js";
import "./chunk-A6VGRDHN.js";
import "./chunk-6ZLXBWDB.js";
import "./chunk-OTF7M54K.js";
import "./chunk-PRQVSGD2.js";
import "./chunk-LD3K5ATK.js";
import "./chunk-Y2QSYZTA.js";
import "./chunk-A5R57BAV.js";
import "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/modules/modules.routes.ts
var ROUTES = [
  {
    path: ":id",
    loadComponent: () => import("./chunk-ZGNT5OPV.js").then((m) => m.ModulesComponent),
    children: [
      {
        path: "about",
        loadComponent: () => import("./chunk-U75PKZTA.js").then(
          (m) => m.ModuleAboutComponent
        )
      },
      {
        path: "systems",
        loadComponent: () => import("./chunk-N3XLEAN7.js").then(
          (m) => m.ModuleSystemsComponent
        )
      },
      {
        path: "extend/:id",
        loadComponent: () => import("./chunk-26W5ZVFO.js").then(
          (m) => m.ExtensionOutletComponent
        )
      },
      {
        path: "history",
        canActivate: [authorisedAdminGuard],
        loadComponent: () => import("./chunk-O73RFZJB.js").then(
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
//# debugId=fe468b63-ed84-58c1-9ac1-c235d57e87a2
//# sourceMappingURL=chunk-O6624DKY.js.map
