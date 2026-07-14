import React from 'react';
import { cn } from '../../utilities'; // Assuming correct path for cn
import defaultMenuData from './mock/api/menu.json'; // Assuming this mock path is correct
import { MenuProps, MenuItemType, MenuScrollConfig, MenuLayoutVariant } from './types';
import { MenuItem } from './MenuItem';
import { MenuState } from './MenuState';
import { useMenuStyles } from './styles/css'; // Adjusted path

// ---  REMOVED: Helper function to recursively apply the global size ---

// --- Section Header Component ---
const SectionHeader: React.FC<{ label: string; className?: string }> = ({ label, className }) => {
  return (
    <div className={cn(
      "px-3 py-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider",
      className
    )}>
      {label}
    </div>
  );
};

// --- Helper to resolve variant configuration ---
interface VariantConfig {
  enableHeader: boolean;
  enableFooter: boolean;
  enableScroll: boolean;
  enableSections: boolean;
  defaultScrollHeight?: string;
}

const getVariantConfig = (variant: MenuLayoutVariant = 'default'): VariantConfig => {
  const configs: Record<MenuLayoutVariant, VariantConfig> = {
    'default': {
      enableHeader: false,
      enableFooter: false,
      enableScroll: false,
      enableSections: false,
    },
    'with-header': {
      enableHeader: true,
      enableFooter: false,
      enableScroll: false,
      enableSections: false,
    },
    'with-footer': {
      enableHeader: false,
      enableFooter: true,
      enableScroll: false,
      enableSections: false,
    },
    'with-scroll': {
      enableHeader: false,
      enableFooter: false,
      enableScroll: true,
      enableSections: false,
      defaultScrollHeight: '300px',
    },
    'with-sections': {
      enableHeader: false,
      enableFooter: false,
      enableScroll: false,
      enableSections: true,
    },
    'profile': {
      enableHeader: true,
      enableFooter: true,
      enableScroll: false,
      enableSections: true,
    },
    'application': {
      enableHeader: true,
      enableFooter: true,
      enableScroll: true,
      enableSections: true,
      defaultScrollHeight: '400px',
    },
    'compact': {
      enableHeader: true,
      enableFooter: false,
      enableScroll: true,
      enableSections: false,
      defaultScrollHeight: '250px',
    },
    'full': {
      enableHeader: true,
      enableFooter: true,
      enableScroll: true,
      enableSections: true,
      defaultScrollHeight: '400px',
    },
  };
  
  return configs[variant];
};

// --- Main Menu Component ---
export const Menu: React.FC<MenuProps> = ({
  data = [],
  onSelect,
  className,
  loading = false,
  emptyMessage,
  loaderConfig,
  children,
  variant = 'default',
  header,
  footer,
  scrollConfig,
  // REMOVED: size = 'md', color = 'brand', variant = 'ghost', appearance = 'subtle',
}) => {
  // Assuming useMenuStyles is available at the new path
  const styles = useMenuStyles({ className });
  
  // Get variant configuration
  const variantConfig = getVariantConfig(variant);

  //  This line ensures 'data' is always an array.
  // If 'data' prop is null, undefined, or an object, it defaults to [].
  const safeData = Array.isArray(data) ? data : [];

  // REMOVED: applyGlobalProps logic
  const processedData = safeData;

  // Use processedData for empty check
  const isEmpty = loading || processedData.length === 0;
  const showEmptyState = loading || isEmpty;
  const emptyStateMessage = !loading && isEmpty ? emptyMessage : undefined;

  // Determine if features should be shown based on variant + explicit props
  const showHeader = header !== undefined && (variantConfig.enableHeader || header !== null);
  const showFooter = footer !== undefined && (variantConfig.enableFooter || footer !== null);
  
  // For scroll: explicit scrollConfig overrides variant, otherwise use variant config
  const shouldEnableScroll = scrollConfig?.enabled ?? variantConfig.enableScroll;
  const scrollHeight = scrollConfig?.maxHeight ?? variantConfig.defaultScrollHeight ?? '300px';
  
  // Calculate scroll styles
  const scrollStyles: React.CSSProperties = shouldEnableScroll ? {
    maxHeight: scrollHeight,
    overflowY: 'auto',
    overflowX: 'hidden',
  } : {};

  let menuContent;
  if (showEmptyState) {
    // Assuming MenuState is available at the current location
    menuContent = (
      <MenuState
        loading={loading}
        message={emptyStateMessage}
        loaderConfig={loaderConfig}
        className={styles.emptyStateClass}
      />
    );
  } else {
    menuContent = (
      <nav style={scrollStyles}>
        <ul className={styles.listClass}>
          {/* Render from data prop */}
          {processedData.map((item) => {
            // Render section headers differently (if variant supports it or item has the flag)
            if (item.isSectionHeader && (variantConfig.enableSections || item.isSectionHeader)) {
              return (
                <SectionHeader 
                  key={item.value} 
                  label={item.label}
                />
              );
            }
            
            return (
              <MenuItem
                key={item.value}
                item={item} 
                onItemSelect={onSelect}
                // REMOVED: Passing of global size, color, variant, appearance props
              />
            );
          })}
          {/* Render explicit children prop (used by the Indicator Story) */}
          {children}
        </ul>
      </nav>
    );
  }

  return (
    <div className={styles.containerClass} style={styles.borderRadiusStyle}>
      {/* Optional Header */}
      {showHeader && (
        <div className={styles.headerClass}>
          {header}
        </div>
      )}
      
      {/* Main Menu Content */}
      {menuContent}
      
      {/* Optional Footer */}
      {showFooter && (
        <div className={styles.footerClass}>
          {footer}
        </div>
      )}
    </div>
  );
};