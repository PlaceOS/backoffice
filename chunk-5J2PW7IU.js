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

// src/app/users/users.routes.ts
var ROUTES = [
  {
    path: ":id",
    loadComponent: () => import("./chunk-P6LVWUBL.js").then((m) => m.UsersComponent),
    children: [
      {
        path: "about",
        loadComponent: () => import("./chunk-RBSBT5JK.js").then(
          (m) => m.UserAboutComponent
        )
      },
      {
        path: "metadata",
        loadComponent: () => import("./chunk-RPBGTGON.js").then(
          (m) => m.ItemMetadataComponent
        )
      },
      {
        path: "groups",
        canActivate: [authorisedAdminGuard],
        loadComponent: () => import("./chunk-5QYATE5M.js").then(
          (m) => m.UserGroupsComponent
        )
      },
      {
        path: "extend/:id",
        loadComponent: () => import("./chunk-RZPSJI7H.js").then(
          (m) => m.ExtensionOutletComponent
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
//# debugId=a777fd01-d9c0-510d-a019-f4a466f258d9
//# sourceMappingURL=chunk-5J2PW7IU.js.map
