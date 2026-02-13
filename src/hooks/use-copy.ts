import { useCallback,useState } from "react";

const safeString = (v?: string | null) => (v ?? "").toString();

export function useCopyToClipboard(timeout = 2000) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isCopying, setIsCopying] = useState(false);

  const copyToClipboard = useCallback(
    async (text: string, field?: string) => {
      const toCopy = safeString(text);
      setIsCopying(true);
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(toCopy);
        } else {
          const ta = document.createElement("textarea");
          ta.value = toCopy;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }

        setCopiedField(field ?? toCopy);

        setTimeout(() => {
          setCopiedField(null);
        }, timeout);
      } catch  {
        // function to trigger copy
      } finally {
        setIsCopying(false);
      }
    },
    [timeout]
  );

  return {
    copyToClipboard, // function to trigger copy
    copiedField,     // which field was copied (or null)
    isCopying,       // useful for showing loaders
    hasCopied: Boolean(copiedField),
  };
}
