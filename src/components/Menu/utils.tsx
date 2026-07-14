import React from 'react';
const LucideIcon = (props: any) => null;
const MaterialIcon = (props: any) => null;
const PhosphorIcon = (props: any) => null;
import { IconType } from './types';
import { baseMenuSizeVariants } from './styles/base';
import { useMemo } from "react";

export const Icon: React.FC<IconType> = ({
  library,
  name,
  filled,
  size = 20, // Default size
}) => {
  // Props that will be passed to the underlying icon component
  const iconProps: any = {
    name: name,
    size: size,
  };

  // Handle library-specific prop differences
  if (library === 'phosphor') {
    // Phosphor uses 'weight' for its filled/regular variants
    iconProps.weight = filled ? 'fill' : 'regular';
  } else {
    // Assume Lucide and Material can accept a 'filled' prop
    iconProps.filled = filled;
  }

  // Route to the correct library's component
  switch (library) {
    case 'lucide':
      return <LucideIcon {...iconProps} />;
    
    case 'material':
    case 'materialSymbols': // Route 'materialSymbols' to the same place
      return <MaterialIcon {...iconProps} />;
      
    case 'phosphor':
      return <PhosphorIcon {...iconProps} />;
      
    default:
      // Fallback for an unknown library in the JSON
      return <span>?</span>; // Or a default fallback icon
  }
};


/**
 * Shared utility functions for Menu components
 */

export type MenuSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * Icon sizes for menu items based on menu size
 */
export const MENU_ICON_SIZES = {
  xs: 16,
  sm: 18,
  md: 20,
  lg: 24,
} as const;

/**
 * Indicator (dot) sizes for menu items
 */
// REMOVED: MENU_INDICATOR_SIZES

/**
 * Badge sizes for inline elements
 */
export const MENU_BADGE_SIZES = {
  xs: 'text-[10px] px-1 py-0.5',
  sm: 'text-xs px-1.5 py-0.5',
  md: 'text-sm px-2 py-1',
  lg: 'text-base px-2.5 py-1',
} as const;

/**
 * Get icon size based on menu size
 */
export const getMenuIconSize = (size: MenuSize = 'md'): number => {
  return MENU_ICON_SIZES[size];
};

/**
 * Get indicator size class based on menu size
 */
// REMOVED: getMenuIndicatorClass

/**
 * Get badge size class based on menu size
 */
export const getMenuBadgeClass = (size: MenuSize = 'md'): string => {
  return MENU_BADGE_SIZES[size];
};

/**
 * Get all size-related classes for a menu item
 */
export const getMenuSizeClasses = (size: MenuSize = 'md') => {
  const sizeConfig = baseMenuSizeVariants[size];
  return {
    text: sizeConfig.text,
    padding: sizeConfig.padding,
    height: sizeConfig.height,
    gap: sizeConfig.gap,
    iconSize: sizeConfig.iconSize,
  };
};

/**
 * Hook to get computed menu item size classes
 */
export const useMenuItemSize = (size: MenuSize = 'md') => {
  return useMemo(() => {
    return getMenuSizeClasses(size);
  }, [size]);
};

/**
 * Get submenu offset based on parent size
 * Used for positioning flyout submenus
 */
export const getSubmenuOffset = (size: MenuSize = 'md'): string => {
  const offsets = {
    xs: '0.25rem',
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.625rem',
  };
  return offsets[size];
};

/**
 * Get divider height based on menu size
 */
export const getMenuDividerHeight = (size: MenuSize = 'md'): string => {
  const heights = {
    xs: 'h-px',
    sm: 'h-px',
    md: 'h-0.5',
    lg: 'h-0.5',
  };
  return heights[size];
};


