import * as React from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export interface PhoneInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value?: string;
  onChange: (value: string) => void;
  countryCode?: string;
}

const PhoneInput = React.forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ className, value = "", onChange, countryCode = "+998", ...props }, ref) => {
    const [displayValue, setDisplayValue] = React.useState(countryCode);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const formatPhoneNumber = (raw: string) => {
      const cleaned = raw.replace(/[^\d]/g, "");
      let numbers = cleaned;

      if (numbers.startsWith(countryCode.replace("+", ""))) {
        numbers = numbers.slice(countryCode.replace("+", "").length);
      }

      const parts = [];
      if (numbers.length > 0) parts.push(numbers.slice(0, 2));
      if (numbers.length > 2) parts.push(numbers.slice(2, 5));
      if (numbers.length > 5) parts.push(numbers.slice(5, 7));
      if (numbers.length > 7) parts.push(numbers.slice(7, 9));

      return `${countryCode} ${parts.join(" ")}`.trim();
    };

    // Sync with external value
    React.useEffect(() => {
      if (value) {
        setDisplayValue(formatPhoneNumber(value));
      } else {
        setDisplayValue(countryCode);
      }
    }, [value, countryCode]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const start = e.target.selectionStart ?? 0;
      const input = e.target.value;
      const formatted = formatPhoneNumber(input);
      setDisplayValue(formatted);

      // Return only digits (with +)
      const cleaned = formatted.replace(/\s/g, "");
      onChange?.(cleaned);

      // Preserve cursor position
      requestAnimationFrame(() => {
        if (inputRef.current) {
          const diff = formatted.length - input.length;
          inputRef.current.selectionStart = inputRef.current.selectionEnd =
            Math.max(start + diff, 0);
        }
      });
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      if (!displayValue || displayValue === countryCode) {
        setDisplayValue(countryCode + " ");
      }
      props.onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      if (displayValue === countryCode || displayValue === countryCode + " ") {
        setDisplayValue("");
        onChange?.("");
      }
      props.onBlur?.(e);
    };

    return (
      <Input
        type="tel"
        ref={(node) => {
          inputRef.current = node!;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
        }}
        value={displayValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={cn(className)}
        placeholder={`${countryCode} XX XXX XX XX`}
        {...props}
      />
    );
  }
);

PhoneInput.displayName = "PhoneInput";
export { PhoneInput };
