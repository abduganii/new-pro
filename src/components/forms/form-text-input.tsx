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
import { Input, InputProps } from "../ui/input";
import { Skeleton } from "../ui/skeleton";

interface Props extends InputProps {
  name: string;
  label?: string;
  placeholder?: string;
  type?: string;
  className?: string;
  isMultiple?: boolean;
  required?: boolean;
  isLoading?: boolean;
}

export default function FormTextInput({
  name,
  type,
  label,
  placeholder,
  className,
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "-" || e.key === "e") {
      e.preventDefault();
    }
  };

  function capitalizeFirst(str: string) {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  const LocalLanguagesArr = isMultiple ? LanguagesArr : ["none"];
  return LocalLanguagesArr.map((key) => {
    if (key === lang || !isMultiple) {
      return (
        <FormField
          control={control}
          name={key == "none" ? name : name + capitalizeFirst(key)}
          render={({ field }) => {
            return (
              <FormItem
                className={cn("flex flex-col items-start w-full", className)}
              >
                {label && (
                  <FormLabel className="font-medium flex items-center gap-1 text-[#344054] dark:text-white">
                    {t(label)}
                    {required && <span className="text-red-500">*</span>}
                  </FormLabel>
                )}
                <FormControl className="w-full relative">
                  {
                    isLoading ? <Skeleton className="h-10 w-full " /> :
                      <Input
                        type={type ?? "text"}
                        className="w-full h-10"
                        min={0}
                        step="any"
                        onWheel={(e) => e.currentTarget.blur()}
                        onKeyDown={type == "number" ? handleKeyDown : () => { }}
                        placeholder={placeholder ? t(placeholder) : ""}
                        {...field}
                        onChange={(e) => {
                          if (type === "number") {
                            if (isNaN(e.target.valueAsNumber)) {
                              field.onChange(null);
                            } else {
                              field.onChange(e.target.valueAsNumber);
                            }
                          } else {
                            field.onChange(e.target.value);
                          }
                        }}
                        {...props}
                      />
                  }

                </FormControl>
                <FormMessage className="text-sm text-red-500" />
              </FormItem>
            );
          }}
        />
      );
    }
  });
}
