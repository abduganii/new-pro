import { useState } from "react";

import { Dialog, DialogContent } from "./ui/dialog";

export default function PrewImage({
  url,
  className,
  height,
  width,
}: {
  url: string | null;
  className?: string;
  width: number;
  height: number;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {url ? (
        <>
          <img
            src={url}
            alt="img"
            height={height}
            width={width}
            onClick={(e) => {
              e.stopPropagation();
              setOpen(true);
            }}
            className={className}
          />
          <Dialog open={open} onOpenChange={() => setOpen(false)}>
            <DialogContent
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl p-0 bg-transparent border-none shadow-none"
            >
              <img
                width={571}
                height={571}
                src={ url}
                alt={`Preview of image `}
                className="max-h-[80vh] max-w-full object-contain rounded-md"
              />
            </DialogContent>
          </Dialog>
        </>
      ) : (
        ""
      )}
    </>
  );
}
