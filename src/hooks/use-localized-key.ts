import { parseAsString, useQueryState } from "nuqs";
import { useTranslation } from "react-i18next";

function capitalizeFirst(str:string) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function useLocalizedKey({isBackend = false}:{isBackend?:boolean}) {
  const { i18n } = useTranslation();
  const [lang] = useQueryState("lang",parseAsString.withDefault("uz"))

  const LangValue =isBackend ? lang: i18n.language

  function getLocalizedKey(text: string): string {
    return `${text}${capitalizeFirst(LangValue)}`;
  }

  return { getLocalizedKey };
}