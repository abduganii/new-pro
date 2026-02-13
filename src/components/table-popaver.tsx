import { Check, Copy, Info } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

interface ITablePopaver {
  text?: string;
  disc: string;
}

export default function TablePopaver({ disc }: ITablePopaver) {
  const { t } = useTranslation();
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
  
    const plainText = disc.replace(/<[^>]+>/g, ""); // remove HTML tags
    try {
      await navigator.clipboard.writeText(plainText);
      setIsCopied(true);

      setTimeout(() => setIsCopied(false), 1500);
    } catch {
      setIsCopied(false);
    }
  };

  return (
    <Popover>
      <PopoverTrigger
        onClick={(e) => e.stopPropagation()}
        className="cursor-pointer gap-1.5 flex items-center"
      >
        <Info size={18} className="min-w-[18px]" />
        <div
          dangerouslySetInnerHTML={{ __html: disc }}
             className="select-text line-clamp-1 max-w-[200px] overflow-hidden text-ellipsis"
        />
      </PopoverTrigger>

      <PopoverContent onClick={e=>e.stopPropagation()} className="break-words flex items-center gap-2">
        <button 
          onClick={handleCopy}
          className="cursor-pointer p-1 rounded-md hover:bg-muted transition"
          title={t("Click to copy")}
        >
          {isCopied ? (
            <Check size={16} className="text-green-500" />
          ) : (
            <Copy size={16} />
          )}
        </button>
        <div
          dangerouslySetInnerHTML={{ __html: disc }}
          className="select-text"
        />
      </PopoverContent>
    </Popover>
  );
}
