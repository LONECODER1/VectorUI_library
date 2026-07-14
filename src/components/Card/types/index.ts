import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  tag?: string;
  variant?: "default" | "primary" | "outline" | "glass";
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
}
