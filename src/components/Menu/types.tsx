export type IconPosition = 'icon-leading' | 'icon-trailing' | 'icon-both-side' | 'inline-element';

export interface IconType {
  /**
   * The library to pull the icon from.
   * Corresponds to keys in the Icon.tsx component.
   */
  library: 'material' | 'lucide' | 'phosphor' | 'materialSymbols' | string;
  /**
   * The name of the icon.
   * This should match the component export name (e.g., "Sun", "Palette")
   * or the string name (e.g., "person").
   */
  name: string;
  /**
   * Whether the icon should be filled (if supported by the library).
   */
  filled?: boolean;
  /**
   * Optional size override.
   */
  size?: number | string;
}

export type MenuItemVariant = 'filled' | 'ghost'; // Renamed from ButtonStyle subset
export type MenuAppearance = 'strong' | 'subtle'; // Renamed from ButtonAppearance subset
export type MenuColor = 'brand' | string; // Use string for custom colors
export type adaptive=boolean;

// --- ADDED MENU SIZE TYPE ALIAS ---
export type MenuSize = 'xs' | 'sm' | 'md' | 'lg';

/**
 * Predefined layout variants for common menu configurations
 */
export type MenuLayoutVariant = 
  | 'default'           // Basic menu (no header, footer, or scroll)
  | 'with-header'       // Menu with header section
  | 'with-footer'       // Menu with footer section
  | 'with-scroll'       // Scrollable menu
  | 'with-sections'     // Menu with section headers enabled
  | 'profile'           // Header + Footer + Sections (user profile menu)
  | 'application'       // Header + Footer + Scroll + Sections (full-featured app menu)
  | 'compact'           // Header + Scroll (compact navigation)
  | 'full';             // All features enabled

export interface MenuItemType {
  label: string;
  value: string;
  icon?: {
    library: string;
    name: string;
    filled?: boolean;
  };
  iconPosition?: IconPosition;
  children?: MenuItemType[];
  // --- REPLACED INLINE TYPE WITH MenuSize ---
  size?: MenuSize; 
  /**
   * The appearance of the menu item (inherits from MenuProps or parent MenuItem)
   */
  appearance?: MenuAppearance;
  /**
   * The visual style variant of the menu item (inherits from MenuProps or parent MenuItem)
   */
  variant?: MenuItemVariant;
  indicator?:boolean; // RE-ADDED: Controls the new left-border feature
  /**
   * The color theme of the menu item (inherits from MenuProps or parent MenuItem)
   */
  color?: MenuColor;
  description?: string;
  adaptive?:adaptive;
  /**
   * Marks this item as a section header (non-clickable, styled differently)
   */
  isSectionHeader?: boolean;
}

export interface MenuScrollConfig {
  /**
   * Enable scrolling behavior
   */
  enabled: boolean;
  /**
   * Maximum height before scrolling activates
   * @default "300px"
   */
  maxHeight?: string;
}

export interface MenuLoaderConfig {
  /**
   * The type of loader animation
   * @default "ring"
   */
  name?: string;
  /**
   * Size of the loader
   * @default 24
   */
  size?: number;
  /**
   * Color of the loader
   * @default "currentColor"
   */
  color?: string;
  /**
   * Width of the loader stroke
   * @default 2
   */
  strokeWidth?: number;
     /**
   * The corner radius of the button (uses globalRadius, cannot be overridden)
   * @deprecated Use theme globalRadius instead
   */
  radius?: never;

   /**
   * enable dark theme styling for menuItems
   */
}

export interface MenuProps {
  data?: MenuItemType[];
  onSelect?: (value: string) => void;
  className?: string;
  /**
   * Loading state for when menu items are being fetched
   */
  loading?: boolean;
  /**
   * Custom empty state message
   * @default "No options available"
   */
  emptyMessage?: string;
  /**
   * Loading state configuration
   */
  loaderConfig?: MenuLoaderConfig;
  children?: React.ReactNode;
  
  /**
   * Predefined layout variant - controls which features are enabled
   * Can be overridden by explicit header/footer/scrollConfig props
   * @default "default"
   */
  variant?: MenuLayoutVariant;
  
  /**
   * Optional header content displayed at the top of the menu
   * When provided with variant, this content will be rendered
   */
  header?: React.ReactNode;
  
  /**
   * Optional footer content displayed at the bottom of the menu
   * When provided with variant, this content will be rendered
   */
  footer?: React.ReactNode;
  
  /**
   * Scroll configuration for the menu items area
   * When provided, overrides variant's default scroll settings
   */
  scrollConfig?: MenuScrollConfig;
  
    /**
   * The corner radius of the button (uses globalRadius, cannot be overridden)
   * @deprecated Use theme globalRadius instead
   */
  radius?: never;
  // Styling props (size, color, variant, appearance) removed from MenuProps
}