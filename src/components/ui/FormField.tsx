import React from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface FormFieldProps {
    id: string;
    label: string;
    type?: "text" | "email" | "tel" | "password" | "textarea";
    placeholder?: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    required?: boolean;
    disabled?: boolean;
    rows?: number;
    className?: string;
}

const FormField = React.forwardRef<
    HTMLInputElement | HTMLTextAreaElement,
    FormFieldProps
>(
    (
        {
            id,
            label,
            type = "text",
            placeholder,
            value,
            onChange,
            error,
            required = false,
            disabled = false,
            rows = 4,
            className,
            ...props
        },
        ref
    ) => {
        const handleChange = (
            e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
        ) => {
            onChange(e.target.value);
        };

        const inputClassName = cn(
            `
              flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm
              ring-offset-background transition-colors
              file:border-0 file:bg-transparent file:text-sm file:font-medium
              placeholder:text-muted-foreground
              focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
              focus-visible:outline-none
              disabled:cursor-not-allowed disabled:opacity-50
            `,
            error &&
                `
                  border-destructive
                  focus-visible:ring-destructive
                `,
            className
        );

        return (
            <motion.div
                className="space-y-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
            >
                <label
                    htmlFor={id}
                    className={cn(
                        `
                          text-sm leading-none font-medium
                          peer-disabled:cursor-not-allowed peer-disabled:opacity-70
                        `,
                        error && "text-destructive"
                    )}
                >
                    {label}
                    {required && (
                        <span className="ml-1 text-destructive">*</span>
                    )}
                </label>

                {type === "textarea" ? (
                    <textarea
                        ref={ref as React.Ref<HTMLTextAreaElement>}
                        id={id}
                        placeholder={placeholder}
                        value={value}
                        onChange={handleChange}
                        disabled={disabled}
                        rows={rows}
                        className={cn(
                            inputClassName,
                            "min-h-[80px] resize-none"
                        )}
                        {...props}
                    />
                ) : (
                    <input
                        ref={ref as React.Ref<HTMLInputElement>}
                        type={type}
                        id={id}
                        placeholder={placeholder}
                        value={value}
                        onChange={handleChange}
                        disabled={disabled}
                        className={inputClassName}
                        {...props}
                    />
                )}

                {error && (
                    <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-sm text-destructive"
                    >
                        {error}
                    </motion.p>
                )}
            </motion.div>
        );
    }
);

FormField.displayName = "FormField";

export { FormField };
