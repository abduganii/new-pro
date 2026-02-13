import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import SearchInput from "@/components/filter/search-input";
import { Button } from "@/components/ui/button";

export default function Filters() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="bg-background pb-4  gap-2 rounded-t-sm flex  ">
      <SearchInput />

      <Button className="gap-[2px] ml-auto" onClick={() => navigate("new")}>
        <Plus /> {t("add")}
      </Button>
    </div>
  );
}
