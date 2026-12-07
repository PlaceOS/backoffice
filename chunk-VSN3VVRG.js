import {
  authorisedAdminGuard
} from "./chunk-K3EZLG4E.js";
import "./chunk-PSPECOIF.js";
import "./chunk-J24VJC73.js";
import "./chunk-APPOM3BM.js";
import "./chunk-TCQX5TOL.js";
import "./chunk-T3FLJUD4.js";
import "./chunk-SSMSVMKE.js";
import "./chunk-NJB2ZDGD.js";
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

// src/app/admin/admin.routes.ts
var ROUTES = [
  {
    path: "",
    loadComponent: () => import("./chunk-BI23SNAA.js").then((m) => m.PlaceComponent),
    canActivate: [authorisedAdminGuard],
    children: [
      {
        path: "about",
        loadComponent: () => import("./chunk-4EPRXYOW.js").then(
          (m) => m.PlaceDetailsComponent
        )
      },
      {
        path: "reconciliation",
        loadComponent: () => import("./chunk-EDVH4U2S.js").then(
          (m) => m.ReconciliationComponent
        )
      },
      {
        path: "reconciliation/:id",
        loadComponent: () => import("./chunk-CBWTO3UY.js").then((m) => m.ReconciliationReceiptComponent)
      },
      {
        path: "database",
        loadComponent: () => import("./chunk-WMDL3JRF.js").then(
          (m) => m.PlaceDatabaseDetailsComponent
        )
      },
      {
        path: "clusters",
        loadComponent: () => import("./chunk-KIAN23DD.js").then(
          (m) => m.PlaceClusterDetailsComponent
        )
      },
      {
        path: "clusters/:id",
        loadComponent: () => import("./chunk-P6J5TSHE.js").then((m) => m.PlaceClusterTaskListComponent)
      },
      {
        path: "interfaces",
        loadComponent: () => import("./chunk-UFMVTE3H.js").then(
          (m) => m.AdminInterfacesComponent
        )
      },
      {
        path: "brokers",
        loadComponent: () => import("./chunk-D3I6JDYU.js").then(
          (m) => m.AdminBrokersComponent
        )
      },
      {
        path: "edge",
        loadComponent: () => import("./chunk-DHWPW4YS.js").then(
          (m) => m.PlaceEdgeComponent
        )
      },
      {
        path: "edge/:id",
        loadComponent: () => import("./chunk-DHWPW4YS.js").then(
          (m) => m.PlaceEdgeComponent
        )
      },
      {
        path: "extensions",
        loadComponent: () => import("./chunk-IDXD7CK6.js").then(
          (m) => m.PlaceExtensionsComponent
        )
      },
      {
        path: "staff-api",
        loadComponent: () => import("./chunk-KX23CDHM.js").then(
          (m) => m.PlaceStaffAPIComponent
        )
      },
      {
        path: "resource-imports",
        loadComponent: () => import("./chunk-APH3DYMS.js").then(
          (m) => m.ResourceImportsComponent
        )
      },
      {
        path: "schemas",
        loadComponent: () => import("./chunk-MZRWS2OF.js").then(
          (m) => m.AdminSchemasComponent
        )
      },
      {
        path: "api-keys",
        loadComponent: () => import("./chunk-44JSFSU6.js").then(
          (m) => m.AdminAPIKeysComponent
        )
      },
      {
        path: "upload-storage",
        loadComponent: () => import("./chunk-2MXGOSBY.js").then(
          (m) => m.StorageComponent
        )
      },
      {
        path: "signage-ai",
        loadComponent: () => import("./chunk-4VK5PCWU.js").then(
          (m) => m.SignageAIComponent
        )
      },
      {
        path: "upload-library",
        loadComponent: () => import("./chunk-XVHNVLVL.js").then(
          (m) => m.UploadLibraryComponent
        )
      },
      {
        path: "signage-plugins",
        loadComponent: () => import("./chunk-RDNPG6G4.js").then(
          (m) => m.AdminSignagePluginsComponent
        )
      },
      {
        path: "build-jobs",
        loadComponent: () => import("./chunk-OSZFH2FZ.js").then(
          (m) => m.PlaceBuildListComponent
        )
      },
      {
        path: "extend/:id",
        loadComponent: () => import("./chunk-CXMTJFLJ.js").then(
          (m) => m.ExtensionOutletComponent
        )
      },
      { path: "**", redirectTo: "about" }
    ]
  },
  { path: "**", redirectTo: "" }
];
export {
  ROUTES
};
//# debugId=455f4b38-23d4-5f85-9c41-a6eca201bd61
//# sourceMappingURL=chunk-VSN3VVRG.js.map
