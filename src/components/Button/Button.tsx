import React, { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { ButtonProps } from "./types/index";
import "./styles/Button.css";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            children,
            variant = "primary",
            size = "md",
            loading = false,
            disabled = false,
            leftIcon: LeftIcon,
            rightIcon: RightIcon,
            className = "",
            ...props
        },
        ref
    ) => {
        const baseClass = "vui-btn";
        const variantClass = `vui-btn--${variant}`;
        const sizeClass = `vui-btn--${size}`;
        const disabledClass = disabled || loading ? "vui-btn--disabled" : "";

        const combinedClasses = [
            baseClass,
            variantClass,
            sizeClass,
            disabledClass,
            className,
        ]
            .filter(Boolean)
            .join(" ");

        return (
            <button
                ref={ref}
                className={combinedClasses}
                disabled={disabled || loading}
                aria-busy={loading}
                aria-live="polite"
                {...props}
            >
                {loading && <Loader2 className="vui-btn__spinner" size={16} aria-hidden="true" />}
                {!loading && LeftIcon && <LeftIcon size={16} aria-hidden="true" />}
                {children && <span>{children}</span>}
                {!loading && RightIcon && <RightIcon size={16} aria-hidden="true" />}
            </button>
        );
    }
);

Button.displayName = "Button";
