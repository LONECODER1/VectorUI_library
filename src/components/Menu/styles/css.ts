// css.ts
import { useMemo } from 'react';
import { cn, mapFont } from "../../../utilities";
// Import necessary hooks for color/theme
import { useTheme } from "../../../hooks";
import { useColorPalette } from "../../../hooks";
import { getResponsiveRadius } from "../../../utilities/theme-utilities";

// --- PLACEHOLDER FOR MENU-SPECIFIC COLOR LOGIC ---
type MenuColor = 'brand' | string;
type MenuVariant = 'filled' | 'ghost';
type MenuAppearance = 'strong' | 'subtle';
type MenuSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'; 


export interface MenuStyles {
  containerClass: string;
  listClass: string;
  itemClass: string;
  emptyStateClass: string;
  flexItemClass: string;
  inlineElementBadgeClass: string;
  menuItemlistClass: string;
  menuItemContentClass: string;
  childrenContainerClass: string;
  childrenContainerStyle: string;
  indicatorLineClass: string;
  headerClass: string;
  footerClass: string;
  borderRadiusStyle: React.CSSProperties; 
}

interface MenuStyleProps {
  className?: string;
  color?: MenuColor;
  variant?: MenuVariant;
  appearance?: MenuAppearance;
  size?: MenuSize; 
  // FIX: Added prop to receive globalRadius directly from MenuItem.tsx
  globalRadius?: string; 
  adaptive?: boolean,
}

export const useMenuStyles = (props: MenuStyleProps): MenuStyles => {
  const { 
    className,
    color, 
    variant, 
    appearance, 
    size: propSize, 
    // FIX: Destructure globalRadius from props
    globalRadius, 
    adaptive
  } = props;

  // Utilize theme for color resolution and palette generation
  const theme = useTheme(); 
  useColorPalette();
  
  // Resolve the CSS color name (e.g., 'purple' or a hex code name)
  const cssColorName = theme.getColorName(color || 'brand');

  const radiusSize = propSize || 'md'; 
  // FIX: Use prop value if available (from MenuItem), otherwise fall back to useTheme()
  const finalGlobalRadius = globalRadius || theme.globalRadius; 

  return useMemo(() => {
    const fontClass = mapFont();

    // 1. Calculate borderRadiusStyle using the passed prop or fallback value
    const borderRadiusStyle: React.CSSProperties =
        finalGlobalRadius === "circle"
          ? { borderRadius: "9999px" }
          : {
              borderRadius: `${getResponsiveRadius(finalGlobalRadius, radiusSize)}px`,
            };

    const containerClass = cn(
      "menu-container min-w-[200px] bg-white shadow-lg border border-gray-200 dark:bg-neutral-900 dark:border-neutral-800",
      fontClass,
      className
    );

    const listClass = "flex flex-col space-y-1 list-none m-0 p-0";
    
    // COMBINED: Basic styles + resolved color/hover/active styles
    const itemClass = cn(
      "cursor-pointer transition-colors duration-150",
    );
    
    const emptyStateClass = "flex items-center justify-center py-6 text-neutral-400";
    
    const flexItemClass = "flex items-center";
    
    // Adjusted: use color-aware styles
    const inlineElementBadgeClass = "ml-2 bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300 rounded";
    
    const menuItemlistClass = "relative cursor-pointer whitespace-nowrap list-none group"; 
    
    const menuItemContentClass = "transition-colors duration-150  pl-4";
    
    const childrenContainerClass = "absolute top-0 left-full z-10 min-w-[150px]";
    const childrenContainerStyle = "bg-white rounded-lg shadow-lg border border-gray-100 dark:bg-neutral-900 dark:border-neutral-800";
    
    // NEW: Class for the vertical indicator line
    const indicatorLineClass = "absolute top-0 left-0 w-1 h-full transition-opacity duration-150 opacity-0"; 

    // NEW: Classes for header and footer sections
    const headerClass = "px-3 py-3 border-b border-gray-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50";
    const footerClass = "px-3 py-3 border-t border-gray-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50";

    return {
      containerClass,
      listClass,
      itemClass,
      emptyStateClass,
      flexItemClass,
      inlineElementBadgeClass,
      menuItemlistClass,
      menuItemContentClass,
      childrenContainerClass,
      childrenContainerStyle,
      indicatorLineClass,
      headerClass,
      footerClass,
      borderRadiusStyle, 
    };
  }, [
      className, 
      cssColorName, 
      variant, 
      appearance,
      radiusSize,
      // CRITICAL FIX: Explicitly depend on the final calculated radius value string
      finalGlobalRadius,
      adaptive
  ]);
};