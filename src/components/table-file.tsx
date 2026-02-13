import { File } from "lucide-react";

export default function TableFile({ url }: { url: string | null }) {
  return (
    <>
      {url ? (
        <a href={url} target="_blank" className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <File className="w-4 h-4" />
          <span>File</span>
        </a>
      ) : (
        <div>

        </div>
      )}
    </>
  );
}
