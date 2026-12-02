import {
  authorisedAdminGuard
} from "./chunk-LYWGCQYU.js";
import "./chunk-ZEYFN7LQ.js";
import "./chunk-XRF2GIIT.js";
import "./chunk-SBKLZZRV.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-52KOLIHZ.js";
import "./chunk-W43E54A2.js";
import "./chunk-IUWRW6TZ.js";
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
    loadComponent: () => import("./chunk-SLA6YLT4.js").then((m) => m.ModulesComponent),
    children: [
      {
        path: "about",
        loadComponent: () => import("./chunk-XBGVLLXT.js").then(
          (m) => m.ModuleAboutComponent
        )
      },
      {
        path: "systems",
        loadComponent: () => import("./chunk-PFRDYSCE.js").then(
          (m) => m.ModuleSystemsComponent
        )
      },
      {
        path: "extend/:id",
        loadComponent: () => import("./chunk-GRIW7ALH.js").then(
          (m) => m.ExtensionOutletComponent
        )
      },
      {
        path: "history",
        canActivate: [authorisedAdminGuard],
        loadComponent: () => import("./chunk-ENQMWZBH.js").then(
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
//# debugId=010ef578-a41f-5bb8-ac0b-e8b685f4ff79
//# sourceMappingURL=chunk-X6IKWCTA.js.map
