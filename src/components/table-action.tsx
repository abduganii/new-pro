import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye, Loader, MoreHorizontal, Pencil } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { DeleteData, UpdateData } from "@/service/api-helpers";

import { Button } from "./ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  // DialogTrigger,
} from "./ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export default function TableAction({
  url,
  ShowPreview,
  ShowUpdate = true,
  ShowDelete = true,
  hardDelete = true,
  queries,
  id,
}: {
  url: string;
  ShowPreview?: boolean;
  ShowUpdate?: boolean;
  ShowDelete?: boolean;
  hardDelete?: boolean;
  id: string;
  queries?: object
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [open, setOpen] = useState<boolean>(false);
  const [openDrob, setOpenDrob] = useState<boolean>(false);
  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (hardDelete) return await DeleteData(url, String(id), queries);
      else return await UpdateData(url, String(id), { is_deleted: true });
    },
    onSuccess: () => {
      toast.success(t("deleteToast"));
      queryClient.invalidateQueries({ queryKey: [url] });
      setOpen(false);
      setOpenDrob(false);
    },
  });

  return (
    <div className="text-end">
      <DropdownMenu open={openDrob} onOpenChange={setOpenDrob}>
        <DropdownMenuTrigger className="text-end" asChild>
          <Button variant="ghost" className="h-8 text-end w-8 p-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent onClick={(e) => e.stopPropagation()} align="end">
          {ShowUpdate ? (
            <DropdownMenuItem onClick={() => navigate(`${id}`)}>
              <Pencil className="text-black" /> {t("update")}
            </DropdownMenuItem>
          ) : (
            ""
          )}
          {ShowPreview ? (
            <DropdownMenuItem
              className="justify-between"
              onClick={() => navigate(`${id}/info`)}
            >
              <Eye className="text-black" /> {t("singlePage")}
            </DropdownMenuItem>
          ) : (
            ""
          )}
          {ShowDelete ? (
            <Dialog
              open={open}
              onOpenChange={(open) => {
                setOpen(open);
                setOpenDrob(open);
              }}
            >
              {/* <DialogTrigger
                onClick={() => {
                  setOpen(true);
                }}
                className="w-full"
              >
                <p
                  className={
                    "px-[6px] gap-3 flex items-center text-start text-sm rounded-md hover:bg-muted py-[4px]"
                  }
                >
                  <Trash2 className="ml-[2px]" size={16} />
                  {t("delete")}
                </p>
              </DialogTrigger> */}
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="text-center pt-3 ">
                    {t("deleteConfirm")}
                  </DialogTitle>
                </DialogHeader>
                {/* <div className="text-center">
                  <Trash2 size={70} className="m-auto" color="red" />
                </div> */}
                <DialogFooter className="sm:justify-start mt-5 w-full flex gap-2">
                  <DialogClose className="w-1/2 " asChild>
                    <Button type="button" variant="outline">
                      {t("close")}
                    </Button>
                  </DialogClose>
                  <Button
                    variant={"destructive"}
                    onClick={() => mutate()}
                    className="w-1/2"
                  >

                    {isPending ? <Loader className="animate-spin" /> : ""}{t("yes")}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          ) : (
            ""
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
