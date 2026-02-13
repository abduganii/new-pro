import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { Button } from "./components/ui/button";

export default function NotFound() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (

    <div className="flex-1 flex flex-col items-center justify-center px-8">
      <div className="text-center max-w-xl">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary">404</h1>
        </div>

        <p className="text-xl text-muted-foreground mb-8">{t("notFoundText")}</p>

        <p className="text-sm text-muted-foreground mb-10 leading-relaxed">
          The page you're looking for doesn't exist. It might have been moved or deleted. Please check the URL or use
          the navigation to find what you need.
        </p>

        <Button onClick={() => navigate("/")} className="bg-primary hover:bg-primary/80 text-white px-6 py-2 rounded-lg font-medium">
          {t("goDashboard")}
        </Button>
      </div>
    </div>
  );
}
