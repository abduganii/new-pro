import { ComponentProps } from "react";
import { parseAsString, useQueryState } from "nuqs";
import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";
import { LanguagesArr } from "@/utils/i18n";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Textarea } from "../ui/textarea";
import { Skeleton } from "../ui/skeleton";

interface Props extends ComponentProps<"textarea"> {
  name: string;
  label?: string;
  isMultiple?: boolean;
  isLoading?: boolean;
  textareaClassName?: string;
}

export default function FormTextArea({
  name,
  label,
  placeholder,
  className,
  textareaClassName,
  disabled,
  isMultiple,
  required,
  isLoading,
  ...props
}: Props) {
  const { control } = useFormContext();
  const { t } = useTranslation();

  const [lang] = useQueryState(
    "lang",
    parseAsString.withDefault(isMultiple ? "uz" : "none")
  );
  const LocalLanguagesArr = isMultiple ? LanguagesArr : ["none"];

  function capitalizeFirst(str: string) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
  return LocalLanguagesArr.map((key) => {
    if (key === lang || !isMultiple) {
      return (
        <FormField
          control={control}
          name={key == "none" ? name : name + capitalizeFirst(key)}
          render={({ field }) => (
            <FormItem
              className={cn("flex flex-col items-start w-full", className)}
            >
              {label && (
                <FormLabel className="font-medium flex items-center gap-1 text-[#344054] dark:text-white">
                  {t(label)}
                  {required && <span className="text-red-500">*</span>}
                </FormLabel>
              )}
              <FormControl className="w-full">
                {
                  isLoading ? <Skeleton className="h-10 min-h-[72px]" /> :
                    <Textarea
                      className={cn("w-full min-h-[72px]", textareaClassName)}
                      rows={8}
                      cols={50}
                      disabled={disabled}
                      placeholder={placeholder ? t(placeholder) : ""}
                      {...field}
                      onChange={field.onChange}
                      {...props}
                    />
                }
              </FormControl>
              <FormMessage className="text-sm text-red-500" />
            </FormItem>
          )}
        />
      );
    }
  });
}
