import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";


const languages: { [key: string]: string } = {
  uz: "O'zbekcha",
  kr: "Ўзбекча",
  en: "English",
  ru: "Русский",
};

export default function LanguageSelector() {
  const { i18n } = useTranslation();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className="flex justify-end">
        <div className="flex w-fit items-center border text-foreground bg-background text-sm font-medium h-9 py-2 px-3 border-input justify-center rounded-md">
          <span className="mr-2 flex justify-center">
            <span>{languages[i18n.language]}</span>
          </span>
          <ChevronDown width={16} height={16} />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        defaultValue={i18n.language}
        className="w-48 rounded-lg"
      >
        <DropdownMenuItem onSelect={() => i18n.changeLanguage("uz")}>
          <img src={'/images/uzbekistan.svg'} width={16} height={16} alt="uzb flag" />
          <span>O'zbekcha</span>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => i18n.changeLanguage("kr")}>
          <img src={'/images/uzbekistan.svg'} width={16} height={16} alt="cr flag" />
          <span>Ўзбекча</span>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => i18n.changeLanguage("en")}>
          <img src={'/images/english.png'} width={16} height={16} alt="en flag" />
          <span>English</span>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => i18n.changeLanguage("ru")}>
          <img src={'/images/russion.png'} width={16} height={16} alt="ru flag" />
          <span>Русский</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
