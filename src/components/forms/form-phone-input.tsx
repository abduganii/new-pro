import { useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/utils";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import {  InputProps } from "../ui/input";
import { PhoneInput } from "./phone-input";

interface Props extends InputProps {
  name: string;
  label?: string;
  placeholder?: string;
  className?: string;
  required?:boolean;
}

export default function FormPhoneInput({
  name,
  label,
  placeholder,
  className,
  required,
  ...props
}: Props) {
  const { control } = useFormContext();
  const { t } = useTranslation();

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={cn("flex flex-col items-start w-full", className)}>
          {label && (
            <FormLabel className="font-medium flex items-center gap-1 text-[#344054] dark:text-white">
              {t(label)}
              {required && <span className="text-red-500">*</span>}
            </FormLabel>
          )}
          <FormControl className="w-full">
            <PhoneInput
              className="w-full h-10"
              placeholder={placeholder ? t(placeholder) : ""}
              {...field}
              value={field.value} 
              // eslint-disable-next-line @typescript-eslint/ban-ts-comment
              // @ts-expect-error
              onChange={(value) =>field.onChange(value) } 
              {...props}
            />
          </FormControl>
          <FormMessage className="text-sm text-red-500" />
        </FormItem>
      )}
    />
  );
}
