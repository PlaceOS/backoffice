import {
  authorisedAdminGuard
} from "./chunk-XOZHMJFR.js";
import "./chunk-MVEFWTB4.js";
import "./chunk-J24VJC73.js";
import "./chunk-APPOM3BM.js";
import "./chunk-TCQX5TOL.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-USWNIZOI.js";
import "./chunk-N43NTTQN.js";
import "./chunk-A6VGRDHN.js";
import "./chunk-SRTXX4K5.js";
import "./chunk-XNCZCMET.js";
import "./chunk-OTF7M54K.js";
import "./chunk-SGELKTWT.js";
import "./chunk-WBNSBJJ6.js";
import "./chunk-Y2QSYZTA.js";
import "./chunk-A5R57BAV.js";
import "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/modules/modules.routes.ts
var ROUTES = [
  {
    path: ":id",
    loadComponent: () => import("./chunk-NJMOPSLE.js").then((m) => m.ModulesComponent),
    children: [
      {
        path: "about",
        loadComponent: () => import("./chunk-Z3JW3SW3.js").then(
          (m) => m.ModuleAboutComponent
        )
      },
      {
        path: "systems",
        loadComponent: () => import("./chunk-BAO22CJW.js").then(
          (m) => m.ModuleSystemsComponent
        )
      },
      {
        path: "extend/:id",
        loadComponent: () => import("./chunk-RZPSJI7H.js").then(
          (m) => m.ExtensionOutletComponent
        )
      },
      {
        path: "history",
        canActivate: [authorisedAdminGuard],
        loadComponent: () => import("./chunk-QU5X34KV.js").then(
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
//# sourceMappingURL=chunk-Q67ZGZRY.js.map
