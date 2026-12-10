import {
  authorisedAdminGuard
} from "./chunk-G2BWMCEE.js";
import "./chunk-7Z4WKIPZ.js";
import "./chunk-674OWQVH.js";
import "./chunk-7N2XFDVP.js";
import "./chunk-TCQX5TOL.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-A6VGRDHN.js";
import "./chunk-YNFKVV43.js";
import "./chunk-LH7DXEKG.js";
import "./chunk-OTF7M54K.js";
import "./chunk-SGELKTWT.js";
import "./chunk-WBNSBJJ6.js";
import "./chunk-A5R57BAV.js";
import "./chunk-T5QDWZ72.js";
import "./chunk-RQBZITXC.js";

// src/app/users/users.routes.ts
var ROUTES = [
  {
    path: ":id",
    loadComponent: () => import("./chunk-HN5VQT6R.js").then((m) => m.UsersComponent),
    children: [
      {
        path: "about",
        loadComponent: () => import("./chunk-A7ZVQA7L.js").then(
          (m) => m.UserAboutComponent
        )
      },
      {
        path: "metadata",
        loadComponent: () => import("./chunk-YOJYN74V.js").then(
          (m) => m.ItemMetadataComponent
        )
      },
      {
        path: "groups",
        canActivate: [authorisedAdminGuard],
        loadComponent: () => import("./chunk-Y4EXLG2I.js").then(
          (m) => m.UserGroupsComponent
        )
      },
      {
        path: "extend/:id",
        loadComponent: () => import("./chunk-XV77CQEI.js").then(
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
//# debugId=9c7375c9-0c03-5495-b00e-7b28fab518fe
//# sourceMappingURL=chunk-B3VQTMBQ.js.map
