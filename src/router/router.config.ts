import type { AppRoute } from "./router.types";

const dynamicRoutes = import.meta.glob("../pages/**/route.ts", {
    eager: true,
}) as Record<string, { default: AppRoute[] }>;

export const appRoutes: AppRoute[] = [];

for (const file of Object.values(dynamicRoutes)) {
    appRoutes.push(...file.default);
}
