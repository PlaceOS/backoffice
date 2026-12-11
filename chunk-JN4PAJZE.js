import {
  BackofficeUsersService
} from "./chunk-MNUUZ7A5.js";
import {
  hasSupportSubsystem
} from "./chunk-3FV4IYV2.js";
import {
  Router
} from "./chunk-3LEOF4YV.js";
import {
  online
} from "./chunk-GHADS22E.js";
import {
  waitForSignalValue
} from "./chunk-OTF7M54K.js";
import {
  inject
} from "./chunk-SS35FG4L.js";

// src/app/ui/guards/authorised.guard.ts
function authorisedGuard(allowed) {
  return async (route) => {
    const router = inject(Router);
    const users = inject(BackofficeUsersService);
    await waitForSignalValue(online, (_) => _, 50, Infinity);
    const user = await waitForSignalValue(
      users.user,
      (_) => !!_
    ).catch(() => null);
    const can_activate = !!user && allowed(user, route);
    if (!can_activate) router.navigate(["/unauthorised"]);
    return can_activate;
  };
}
var authorisedUserGuard = authorisedGuard(
  (user, route) => user.sys_admin || user.support || !route.data?.["role_only"] && hasSupportSubsystem()
);
var authorisedAdminGuard = authorisedGuard(
  (user, route) => user.sys_admin || !!route.routeConfig?.data?.["allow_subsystem"] && hasSupportSubsystem()
);

export {
  authorisedUserGuard,
  authorisedAdminGuard
};
//# debugId=e626a864-16a0-513e-8dfc-80344bd9526c
//# sourceMappingURL=chunk-JN4PAJZE.js.map
