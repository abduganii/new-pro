import { useState } from "react";

import { Dialog, DialogContent } from "./ui/dialog";

export default function TableImage({ url }: { url: string | null }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {url ? (
        <div className="w-[56px] min-h-[56px] " onClick={(e) => e.stopPropagation()}>
          <img
            src={url}
            alt="img"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(true);
            }}
            className="rounded-lg cursor-pointer  w-[56px] aspect-square object-cover"
            width={56}
            height={56}
          />
          <Dialog open={open} onOpenChange={() => setOpen(false)}>
            <DialogContent
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl p-0 bg-transparent border-none shadow-none"
            >
              <img
                src={url}
                alt={`Preview of image `}
                height={571}
                width={571}
                className="max-h-[80vh] max-w-full object-contain rounded-md"
              />
            </DialogContent>
          </Dialog>
        </div>
      ) : (
        <div className="w-[56px] min-h-[56px] ">

        </div>
      )}
    </>
  );
}
