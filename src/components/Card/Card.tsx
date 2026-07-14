import React, { forwardRef } from "react";
import { CardProps } from "./types/index";
import "./styles/Card.css";

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      title = "Performance",
      description = "Real-time metrics with live dashboard updates every second.",
      icon = "⚡",
      tag = "Active",
      variant = "default",
      onClick,
      className = "",
      ...props
    },
    ref
  ) => {
    const isClickable = !!onClick;
    const baseClass = "vui-card";
    const variantClass = `vui-card--${variant}`;
    const clickableClass = isClickable ? "vui-card--clickable" : "";

    const combinedClasses = [
      baseClass,
      variantClass,
      clickableClass,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const titleId = title
      ? `vui-card-title-${title.replace(/\s+/g, "-").toLowerCase()}`
      : undefined;

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (onClick && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        onClick(e as any);
      }
    };

    return (
      <div
        ref={ref}
        className={combinedClasses}
        onClick={onClick}
        onKeyDown={isClickable ? handleKeyDown : undefined}
        role={isClickable ? "button" : "article"}
        tabIndex={isClickable ? 0 : undefined}
        aria-labelledby={titleId}
        {...props}
      >
        <div className="vui-card__accent" />
        {icon && (
          <div className="vui-card__icon-container" aria-hidden="true">
            {icon}
          </div>
        )}
        {title && (
          <h3 id={titleId} className="vui-card__title">
            {title}
          </h3>
        )}
        {description && <p className="vui-card__description">{description}</p>}
        <div className="vui-card__footer">
          {tag && <span className="vui-card__tag">{tag}</span>}
          <span className="vui-card__arrow" aria-hidden="true">
            →
          </span>
        </div>
      </div>
    );
  }
);

Card.displayName = "Card";