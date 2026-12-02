import {
  authorisedAdminGuard
} from "./chunk-MU2D3UYQ.js";
import "./chunk-NUOKDN5N.js";
import "./chunk-CU5HFOKI.js";
import "./chunk-SBKLZZRV.js";
import "./chunk-HS2B2TZM.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-JZ73I2JB.js";
import "./chunk-W43E54A2.js";
import "./chunk-77QKMZ6G.js";
import "./chunk-A6VGRDHN.js";
import "./chunk-6ZLXBWDB.js";
import "./chunk-OTF7M54K.js";
import "./chunk-PRQVSGD2.js";
import "./chunk-LD3K5ATK.js";
import "./chunk-Y2QSYZTA.js";
import "./chunk-A5R57BAV.js";
import "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/systems/systems.routes.ts
var ROUTES = [
  {
    path: ":id",
    loadComponent: () => import("./chunk-FN3XDB2D.js").then((m) => m.SystemsComponent),
    children: [
      {
        path: "about",
        loadComponent: () => import("./chunk-NISJCR2X.js").then(
          (m) => m.SystemAboutComponent
        )
      },
      {
        path: "modules",
        loadComponent: () => import("./chunk-Z4XA3BMT.js").then(
          (m) => m.SystemModulesComponent
        )
      },
      {
        path: "triggers",
        loadComponent: () => import("./chunk-2Y4MIPEM.js").then(
          (m) => m.SystemTriggersComponent
        )
      },
      {
        path: "zones",
        loadComponent: () => import("./chunk-SDXSRXEL.js").then(
          (m) => m.SystemZonesComponent
        )
      },
      {
        path: "metadata",
        loadComponent: () => import("./chunk-GDLMMNZD.js").then(
          (m) => m.ItemMetadataComponent
        )
      },
      {
        path: "extend/:id",
        loadComponent: () => import("./chunk-SMELJS76.js").then(
          (m) => m.ExtensionOutletComponent
        )
      },
      {
        path: "history",
        canActivate: [authorisedAdminGuard],
        loadComponent: () => import("./chunk-3EKRTJMN.js").then(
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
//# debugId=a2a65db4-97da-5a4f-b3fb-9eb339caf315
//# sourceMappingURL=chunk-LDJDTHWU.js.map
