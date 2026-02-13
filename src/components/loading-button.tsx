import { ArrowRight, Loader2, Save } from "lucide-react";
import { parseAsString, useQueryState } from "nuqs";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { LanguagesArr } from "@/utils/i18n";

import { Button } from "./ui/button";

export default function LoadingButton({
  className,
  isPending,
  disabled,
  children,
  unlanguageble,
}: {
  className?: string;
  isPending: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  unlanguageble?: boolean;
}) {
  const [lang, setLang] = useQueryState(
    "lang",
    parseAsString.withDefault("uz")
  );
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(unlanguageble || false);

  const handleClick = () => {
    if (lang == "en") setIsSubmitting(true);
    else {
      const currentIndex = LanguagesArr.findIndex((item) => item === lang);
      setLang(LanguagesArr[(currentIndex + 1) % LanguagesArr.length]);
    }
  };

  return (
    <Button
      disabled={isPending || disabled}
      type={
        (isSubmitting && lang == "en") || unlanguageble ? "submit" : "button"
      }
      className={className}
      onClick={isSubmitting ? () => setIsSubmitting(false) : handleClick}
    >
      {lang === "en" || unlanguageble ? children : t("forward")}
      {isPending ? (
        <Loader2 className="animate-spin" />
      ) : lang === "en" || unlanguageble ? (
        <Save className="h-4 w-4 mr-2" />
      ) : (
        <ArrowRight className="h-4 w-4 text-[22px] mr-2" />
      )}
    </Button>
  );
}
