import React from "react";
import { motion } from "motion/react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
    `
      inline-flex items-center justify-center rounded-md text-sm font-medium whitespace-nowrap
      ring-offset-background transition-colors
      focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
      focus-visible:outline-none
      disabled:pointer-events-none disabled:opacity-50
    `,
    {
        variants: {
            variant: {
                default: `
                  bg-primary text-primary-foreground
                  hover:bg-primary/90
                `,
                destructive: `
                  text-destructive-foreground bg-destructive
                  hover:bg-destructive/90
                `,
                outline: `
                  border border-input bg-background
                  hover:bg-accent hover:text-accent-foreground
                `,
                secondary: `
                  bg-secondary text-secondary-foreground
                  hover:bg-secondary/80
                `,
                ghost: "hover:bg-accent hover:text-accent-foreground",
                link: `
                  text-primary underline-offset-4
                  hover:underline
                `,
            },
            size: {
                default: "h-10 px-4 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-11 rounded-md px-8",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean;
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            variant,
            size,
            asChild = false,
            isLoading = false,
            leftIcon,
            rightIcon,
            children,
            disabled,
            ...props
        },
        ref
    ) => {
        const isDisabled = disabled || isLoading;

        return (
            <motion.button
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                disabled={isDisabled}
                whileHover={{ scale: isDisabled ? 1 : 1.02 }}
                whileTap={{ scale: isDisabled ? 1 : 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                {...props}
            >
                {isLoading && (
                    <div
                        className={`
                          mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current
                          border-t-transparent
                        `}
                    />
                )}
                {!isLoading && leftIcon && (
                    <span className="mr-2">{leftIcon}</span>
                )}
                {children}
                {!isLoading && rightIcon && (
                    <span className="ml-2">{rightIcon}</span>
                )}
            </motion.button>
        );
    }
);

Button.displayName = "Button";

export { Button, buttonVariants };
