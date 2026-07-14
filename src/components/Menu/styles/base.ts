export const baseMenuItemStyles = [
  "flex",
  "items-center",
  "justify-between",
  "cursor-pointer",
  "transition-all",
  "duration-200",
  "ease-in-out",
  "focus:outline-none",
  "focus:ring-2",
  "focus:ring-offset-2",
  "disabled:cursor-not-allowed",
  "disabled:opacity-50",
];

export const baseMenuSizeVariants = {
  xs: {
    text: "text-xs",
    padding: "px-2",
    height: "h-8",
    iconSize: 16,
    gap: "gap-1.5",
  },
  sm: {
    text: "text-sm",
    padding: "px-2.5",
    height: "h-9",
    iconSize: 18,
    gap: "gap-2",
  },
  md: {
    text: "text-base",
    padding: "px-3",
    height: "h-10",
    iconSize: 20,
    gap: "gap-2",
  },
  lg: {
    text: "text-lg",
    padding: "px-3.5",
    height: "h-[52px]",
    iconSize: 24,
    gap: "gap-2.5",
  },
};

export const menuItemWrapperStyles = "flex items-center justify-center";

export const indicatorSizeVariants = {
  xs: "w-1.5 h-1.5",
  sm: "w-2 h-2",
  md: "w-2.5 h-2.5",
  lg: "w-3 h-3",
};

export const badgeSizeVariants = {
  xs: "text-[10px] px-1 py-0.5",
  sm: "text-xs px-1.5 py-0.5",
  md: "text-sm px-2 py-1",
  lg: "text-base px-2.5 py-1",
};