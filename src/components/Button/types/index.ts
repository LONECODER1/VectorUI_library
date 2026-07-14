import { ButtonHTMLAttributes, ReactNode } from "react";
import { LucideIcon } from "lucide-react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * The content to be rendered inside the button
   */
  children?: ReactNode;

  /**
   * The visual style of the button
   * @default "primary"
   */
  variant?: ButtonVariant;

  /**
   * The size of the button
   * @default "md"
   */
  size?: ButtonSize;

  /**
   * If true, the button will show a loading spinner and become disabled
   * @default false
   */
  loading?: boolean;

  /**
   * If true, the button will be disabled
   * @default false
   */
  disabled?: boolean;

  /**
   * Icon to be placed on the left side of the button text
   */
  leftIcon?: LucideIcon;

  /**
   * Icon to be placed on the right side of the button text
   */
  rightIcon?: LucideIcon;

  /**
   * Additional custom CSS classes
   */
  className?: string;
}
