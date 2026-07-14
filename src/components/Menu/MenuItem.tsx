import React, { useState, useRef, useEffect, useCallback } from 'react';
// Assuming 'cn' (classNames utility) is correctly imported from a global utilities path
import { cn } from '../../utilities'; 
import { MenuItemType, MenuSize, MenuColor, MenuItemVariant, MenuAppearance,adaptive } from './types'; 
import { Icon } from './utils';
// Updated relative imports based on assumed file structure (one level up for styles)
import { useMenuStyles } from './styles/css';
import { 
  baseMenuItemStyles, 
  baseMenuSizeVariants, 
  badgeSizeVariants 
} from './styles/base';
import { getMenuColorClasses } from './styles/variants'; 

// NEW: Import useTheme to get the global radius
import { useTheme } from '../../hooks'; 


// --- Inline useClickOutside Hook (Temporary fix for missing file) ---
// This hook detects clicks outside the provided ref element and executes a handler.
const useClickOutside = (ref: React.RefObject<HTMLElement>, handler: () => void) => {
  useEffect(() => {
    const listener = (event: MouseEvent) => {
      // Do nothing if clicking ref's element or descendant elements
      if (!ref.current || ref.current.contains(event.target as Node)) {
        return;
      }
      handler();
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler]);
};

// --- Internal Component Props (Exported for Storybook Testing) ---
export interface MenuItemProps {
  item: MenuItemType;
  onItemSelect?: (value: string) => void;
  className?: string;
  children?: React.ReactNode; 
  
  // FIX: Added direct props from Storybook/Menu rendering to resolve TypeScript errors
  size?: MenuSize; 
  color?: MenuColor; 
  variant?: MenuItemVariant; 
  appearance?: MenuAppearance; 

  // Assuming 'selected' is also passed by the Storybook component logic
  selected?: boolean;
  adaptive?:boolean;
}

// --- Recursive MenuItem Component ---
export const MenuItem: React.FC<MenuItemProps> = ({ 
    item, 
    onItemSelect, 
    className, 
    children, 
    // Destructure the new props
    size: propSize, 
    color: propColor, 
    variant: propVariant, 
    appearance: propAppearance,
    selected, 
    adaptive:propAdaptive
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const itemRef = useRef<HTMLLIElement>(null);

  // NEW: Retrieve theme to get the global radius
  const theme = useTheme();

  // FIX: Prioritize prop value > item value > hardcoded default
  const finalSize = propSize || item.size || 'md';
  const finalColor = propColor || item.color || 'brand'; // Added 'brand' default
  const finalVariant = propVariant || item.variant || 'ghost'; // Added 'ghost' default
  const finalAppearance = propAppearance || item.appearance || 'subtle'; // Added 'subtle' default
  const finalAdaptive = propAdaptive || item.adaptive || false;
  
  // Memoize handler to satisfy useClickOutside dependency
  const closeSubmenu = useCallback(() => setIsOpen(false), []);

  // Close this item's submenu if clicked outside
  useClickOutside(itemRef, closeSubmenu);

  // Pass styling props to the style hook
  const styles = useMenuStyles({ 
    className, 
    color: finalColor, 
    variant: finalVariant, 
    appearance: finalAppearance,
    size: finalSize,
    globalRadius: theme.globalRadius, 
    adaptive:finalAdaptive
  });

  const sizeConfig = baseMenuSizeVariants[finalSize];
  
  // Determine if the indicator feature is currently active (either enabled by prop OR selected)
  // This state controls both background suppression and line styling application.
  const isIndicatorActive = item.indicator || selected;

  // Generate color classes using final styles
  // Pass isIndicatorActive to suppress BG hover/active when the feature is on
  // NOTE: Assuming getMenuColorClasses, baseMenuItemStyles, etc. exist and work with these inputs
  const { itemClasses, indicatorLineClasses } = getMenuColorClasses(
    finalColor, 
    finalVariant, 
    finalAppearance,
    isIndicatorActive,
    finalAdaptive
  );

  const hasChildren = item.children && item.children.length > 0;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    if (hasChildren) {
      setIsOpen(!isOpen);
    } else {
      onItemSelect?.(item.value);
    }
  };

  

  const renderIcon = (position?: 'left' | 'right') => {
    if (!item.icon) return null;
    return (
      <Icon
        library={item.icon.library}
        name={item.icon.name}
        filled={item.icon.filled}
        size={sizeConfig.iconSize} 
      />
    );
  };

  const renderContent = () => {
    switch (item.iconPosition) {
      case 'icon-leading':
        return (
          <>
            {renderIcon('left')}
            <span>{item.label}</span>
          </>
        );
      case 'icon-trailing':
        return (
          <>
            <span>{item.label}</span>
          </>
        );
      case 'icon-both-side':
        return (
          <>
            {renderIcon('left')}
            <span>{item.label}</span>
          </>
        );
      case 'inline-element':
        return (
          <>
            <span>{item.label}</span>
            <span 
              className={cn(
                "bg-blue-500 text-white font-medium",
                badgeSizeVariants[finalSize], 
                styles.inlineElementBadgeClass
              )}
            >
              New
            </span>
          </>
        );
      default:
        return (
          <>
            <span>{item.label}</span>
          </>
        );
    }
  };

  const itemStyle: React.CSSProperties = isIndicatorActive ? {} : styles.borderRadiusStyle;

  return (
    <li
      ref={itemRef}
      className={cn(styles.menuItemlistClass, selected && 'is-selected')} // Added selected class logic
      onClick={handleClick}
      // REMOVED overflow:hidden to allow submenu to show
    >
      {/* NEW: Render the vertical indicator line ONLY if item.indicator is enabled */}
      {item.indicator && (
        <div 
          className={cn(
            styles.indicatorLineClass,      // Base positioning and transition
            indicatorLineClasses,          // Color and hover/active logic
            selected && 'opacity-100',     // Force visible if selected
          )} 
        />
      )}
      
      <div
        className={cn(
          ...baseMenuItemStyles,
          sizeConfig.text,
          sizeConfig.padding,
          sizeConfig.height,
          styles.itemClass,
          styles.menuItemContentClass,
          itemClasses // Use itemClasses which suppresses BG hover/active when isIndicatorActive is true
        )}
        style={itemStyle}
      >
        <div className={cn(
          styles.flexItemClass,
          sizeConfig.gap 
        )}>
          {renderContent()}
        </div>

        {/* Group for right-side icons */}
        <div className={cn(
          styles.flexItemClass,
          sizeConfig.gap 
        )}>
          {item.iconPosition === 'icon-trailing' && renderIcon('right')}
          {item.iconPosition === 'icon-both-side' && renderIcon('right')}
          {hasChildren && (
            <Icon
              library="materialSymbols"
              name="chevron_right"
              size={sizeConfig.iconSize} 
            />
          )}
          {/* REMOVED: Old item.indicator rendering */}
        </div>
      </div>

      {/* --- Flyout Sub-menu (rendered from item.children) --- */}
      {hasChildren && isOpen && (
        <ul
          className={cn(
            styles.listClass,
            styles.childrenContainerClass,
            styles.childrenContainerStyle
          )}
          style={{ 
            borderRadius: styles.borderRadiusStyle.borderRadius,
            marginLeft: '0.5rem' // Add some spacing from parent
          }}
        >
          {item.children.map((child) => (
            <MenuItem
              key={child.value}
              item={child}
              onItemSelect={onItemSelect}
              // NOTE: When rendering recursively, we still pass the original props down.
              // If the original props were undefined (from Menu), they remain undefined.
              // If they were provided by Storybook, they are passed down as overrides.
              size={propSize}
              color={propColor}
              variant={propVariant}
              appearance={propAppearance}
              adaptive={propAdaptive}
            />
          ))}
        </ul>
      )}
      
      {/* RENDER EXPLICIT CHILDREN */}
      {children}
    </li>
  );
};