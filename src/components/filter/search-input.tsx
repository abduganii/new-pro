import { Search } from "lucide-react";
import { parseAsInteger, useQueryState } from "nuqs";
import { useTranslation } from "react-i18next";

import debounce from "@/utils/debounce";

import { Input } from "../ui/input";
export default function SearchInput({ className = "" }: { className?: string }) {
  const [search, setSearch] = useQueryState("search");
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const { t } = useTranslation();

  return (
    <div className={`w-full flex items-center relative ${className}`}>
      <Search className="absolute top-2 w-4 opacity-60 left-2 " />
      <Input
        onChange={debounce((e: React.ChangeEvent<HTMLInputElement>) => {
          setSearch(e.target.value);
          if (page != 1) setPage(1);
        }, 500)}
        defaultValue={search || undefined}
        placeholder={t("search")}
        className="w-full bg-background pl-7 h-10"
      />
    </div>
  );
}
