import { Navigate, Route, Routes } from "react-router-dom";
import { nestedRoutes } from "./nestedRoutes";
import { appRoutes } from "./router.config";

import MainLayout from "@/layouts/main-layout";
import PublicLayout from "@/layouts/main-layout/public-layout";
import LoginForm from "@/pages/basic/login/form";
import NotFound from "@/not-found";

import { useAuthStore } from "@/store/auth-store";

export function MyRoutes() {
  const token = useAuthStore((s) => s.token);


  const home = "/dashboard";

  return (
    <Routes>
      <Route
        path="/login"
        element={token ? <Navigate to={home} /> : <LoginForm />}
      />
      {token ? (
        <Route element={<MainLayout />}>
          {nestedRoutes(appRoutes)}
          <Route path="/" element={<Navigate to={home} />} />
          <Route path="/*" element={<NotFound />} />
        </Route>
      ) : (
        <Route element={<PublicLayout />}>
          <Route path="/*" element={<Navigate to="/login" />} />
        </Route>
      )}
    </Routes>
  );
}
