import { Route, Navigate } from "react-router-dom";
import type { AppRoute } from "./router.types";
import { useAuthStore } from "@/store/auth-store";
import { useUserMeStore } from "@/store/me-store";
import Forbidden from "@/forbidden";

export const nestedRoutes = (routes: AppRoute[]) =>
    routes.map(({ Element, url, children, meta }) => {
        const token = useAuthStore.getState().token;
        const userRole = useUserMeStore.getState().userMe?.role?.name;
        if (meta?.requiresAuth && !token) {
            return (
                <Route
                    key={url}
                    path={url}
                    element={<Navigate to="/login" replace />}
                />
            );
        }
        if (meta?.roles && !meta.roles.includes(userRole ?? "")) {
            return (
                <Route
                    key={url}
                    path={url}
                    element={<Forbidden />}
                />
            );
        }
        if (children?.length) {
            return (
                <Route key={url} path={url} element={<Element />}>
                    {nestedRoutes(children)}
                </Route>
            );
        }
        return <Route key={url} path={url} element={<Element />} />;
    });
