import React, { useState, useEffect } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Menu } from '../Menu'; 
import { MenuItem } from '../MenuItem'; 
import type { MenuProps, MenuItemType, MenuColor, MenuItemVariant, MenuAppearance, MenuSize, MenuLayoutVariant } from '../types'; 
// Assuming 'cn' is here
import { cn } from '../../../utilities';

// --- Custom type for the Indicator Control Story ---
type IndicatorTestArgs = Omit<MenuProps, 'variant'> & {
  indicator: boolean;
  testColor: string;
  selectedItem: string; 
  size?: MenuSize; 
  color?: MenuColor;
  itemVariant?: MenuItemVariant;  // Renamed from 'variant' to avoid conflict
  appearance?: MenuAppearance;
  // NEW: Add adaptive property
  adaptive?: boolean; 
  // NEW: Add layoutVariant property
  layoutVariant?: MenuLayoutVariant;
};
// --------------------------------------------------------

// --- DEFAULT DATA (with icons) ---
const defaultMenuData: MenuItemType[] = [
  {
    label: 'Navigation',
    value: 'nav',
    icon: { library: 'lucide', name: 'Compass' },
    children: [
      {
        label: 'Home',
        value: 'home',
        icon: { library: 'lucide', name: 'Home' },
      },
      {
        label: 'About',
        value: 'about',
        icon: { library: 'lucide', name: 'Info' },
      },
      {
        label: 'Products',
        value: 'products',
        icon: { library: 'lucide', name: 'Package' },
        children: [
          {
            label: 'Widget A',
            value: 'widget-a',
            icon: { library: 'lucide', name: 'Box' },
          },
          {
            label: 'Widget B',
            value: 'widget-b',
            icon: { library: 'lucide', name: 'Square' },
          },
        ],
      },
    ],
  },
  {
    label: 'Contact',
    value: 'contact',
    icon: { library: 'lucide', name: 'Mail' },
  },
];

// --- SETTINGS DATA (with icons) ---
const settingsMenuData: MenuItemType[] = [
  {
    label: 'Account',
    value: 'account',
    icon: { library: 'lucide', name: 'User' },
    children: [
      {
        label: 'Profile',
        value: 'profile',
        icon: { library: 'materialSymbols', name: 'person', filled: true },
      },
      {
        label: 'Billing',
        value: 'billing',
        icon: { library: 'lucide', name: 'CreditCard' },
      },
      {
        label: 'Security',
        value: 'security',
        icon: { library: 'lucide', name: 'Lock' },
      },
    ],
  },
  {
    label: 'Appearance',
    value: 'appearance',
    icon: { library: 'phosphor', name: 'Palette' },
    children: [
      {
        label: 'Theme',
        value: 'theme',
        icon: { library: 'lucide', name: 'SunMoon' },
      },
      {
        label: 'Font Size',
        value: 'font-size',
        icon: { library: 'lucide', name: 'Text' },
      },
    ],
  },
  {
    label: 'Integrations',
    value: 'integrations',
    icon: { library: 'lucide', name: 'Plug' },
  },
  {
    label: 'Log Out',
    value: 'logout',
    icon: { library: 'lucide', name: 'LogOut' },
  },
];

// ------------------------------------------------------------------
// --- HELPER FUNCTION TO DETERMINE HEADER/FOOTER VISIBILITY ---
// ------------------------------------------------------------------

/**
 * Determines whether header and footer should be shown based on layoutVariant
 */
const shouldShowHeaderFooter = (layoutVariant?: MenuLayoutVariant) => {
  const variantsWithHeader = ['with-header', 'profile', 'application', 'compact', 'full'];
  const variantsWithFooter = ['with-footer', 'profile', 'application', 'full'];
  
  return {
    showHeader: variantsWithHeader.includes(layoutVariant || 'default'),
    showFooter: variantsWithFooter.includes(layoutVariant || 'default'),
  };
};

// ------------------------------------------------------------------
// --- GLOBAL HELPER FUNCTION TO APPLY INDICATOR & STYLES TO ANY MENU DATA ---
// ------------------------------------------------------------------

/**
 * Recursively clones and applies the `indicator` prop AND global styling props
 * (size, color, variant, appearance, adaptive) to all items in the data.
 * Item-specific styles take precedence over global styles.
 */
const applyGlobalProps = (
    data: MenuItemType[], 
    enableIndicator: boolean,
    // NEW: Add the global styling props
    globalSize?: MenuSize,
    globalColor?: MenuColor,
    globalVariant?: MenuItemVariant,
    globalAppearance?: MenuAppearance,
    // NEW: Add globalAdaptive prop
    globalAdaptive?: boolean,
): MenuItemType[] => {
    
    const applyToItem = (item: MenuItemType): MenuItemType => {
        const newItem: MenuItemType = { 
            ...item, 
            // Apply the indicator flag from the Storybook control
            indicator: item.indicator ?? enableIndicator,
            
            // Apply global styles, but let item's explicit style override the global one
            size: item.size || globalSize,
            color: item.color || globalColor,
            variant: item.variant || globalVariant,
            appearance: item.appearance || globalAppearance,
            // NEW: Apply adaptive flag from the Storybook control
            adaptive: item.adaptive || globalAdaptive, 
        }; 

        if (newItem.children) {
            // Recurse, passing the original global props down
            // NEW: Pass globalAdaptive in the recursive call
            newItem.children = newItem.children.map(child => applyToItem(child));
        }
        return newItem;
    };

    return data.map(applyToItem);
};


// ------------------------------------------------------------------
// --- DATA FOR INDICATOR STORY (NOW A FUNCTION) ---
// ------------------------------------------------------------------
const getIndicatorData = (enableIndicator: boolean): MenuItemType[] => {
    
    // Helper to recursively apply the indicator prop
    const applyIndicator = (item: MenuItemType): MenuItemType => {
        const newItem = { ...item };
        
        if (newItem.value === 'indicator-1' || 
            newItem.value === 'indicator-active' || 
            newItem.value === 'submenu-indicator' || 
            newItem.value === 'sub-1') {
            newItem.indicator = enableIndicator;
        } else {
            newItem.indicator = false; 
        }


        if (newItem.children) {
            newItem.children = newItem.children.map(applyIndicator);
        }
        return newItem;
    };

    const baseData: MenuItemType[] = [
        { 
            label: 'Item with Indicator Feature', 
            value: 'indicator-1', 
            icon: { library: 'lucide', name: 'ArrowRight' }
        },
        { 
            label: 'Selected Item (Enabled Feature)', 
            value: 'indicator-active', 
            color: 'blue' 
        },
        { 
            label: 'With Submenu & Indicator Feature', 
            value: 'submenu-indicator', 
            children: [
                {
                    label: 'Sub Item 1 (Enabled Feature)',
                    value: 'sub-1',
                },
                {
                    label: 'Sub Item 2 (No Feature)',
                    value: 'sub-2',
                },
            ]
        },
    ];
    
    return baseData.map(applyIndicator);
};


// Meta component for Storybook
const meta: Meta<IndicatorTestArgs> = { 
  title: 'Components/Menu',
  component: Menu,
  tags: ['autodocs'],
  argTypes: {
    className: { control: 'text' },
    onSelect: { action: 'selected' },
    data: { control: 'object'},
    loading: { control: 'boolean' },
    emptyMessage: { control: 'text' },
    loaderConfig: { control: 'object' },
    children: { control: 'object' },
    // --- ARG TYPES FOR GLOBAL STYLING (RETAINED FOR CONTROLS) ---
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg'],
      description: '[ITEM OVERRIDE] Size of menu items.',
      table: {
        category: 'MenuItem',
        type: { summary: 'xs | sm | md | lg' },
        defaultValue: { summary: 'md' },
      },
    },
    color: {
      control: { type: 'text' },
      description: '[ITEM OVERRIDE] Global color theme (e.g., "brand").',
      table: {
        category: 'MenuItem',
        type: { summary: 'string' },
        defaultValue: { summary: 'brand' },
      },
    },
    itemVariant: {
      control: { type: 'select' },
      options: ['ghost', 'filled'],
      description: '[ITEM OVERRIDE] Global visual style variant for menu items.',
      table: {
        category: 'MenuItem',
        type: { summary: 'ghost | filled' },
        defaultValue: { summary: 'ghost' },
      },
    },
    appearance: {
      control: { type: 'select' },
      options: ['subtle', 'strong'],
      description: '[ITEM OVERRIDE] Global intensity/appearance.',
      table: {
        category: 'MenuItem',
        type: { summary: 'subtle | strong' },
        defaultValue: { summary: 'subtle' },
      },
    },
    // NEW: Adaptive control
    adaptive: {
        control: 'boolean',
        description: '[ITEM OVERRIDE] Enable dark theme styling.',
        table: {
          category: 'MenuItem',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        }
    },
    // NEW: Layout Variant control
    layoutVariant: {
      control: { type: 'select' },
      options: ['default', 'with-header', 'with-footer', 'with-scroll', 'with-sections', 'profile', 'application', 'compact', 'full'],
      description: 'Predefined layout variant for the menu (controls header, footer, scroll, and section features)',
      table: {
        category: 'Layout',
        type: { summary: 'MenuLayoutVariant' },
        defaultValue: { summary: 'default' },
      },
    },
    // --- indicator ARG TYPE IS RE-ENABLED AS A TOGGLE ---
    indicator: {
      control: 'boolean',
      description: 'Toggle to apply the `indicator: true` prop to specific test items (or globally in most stories)',
      table: {
        category: 'MenuItem',
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      }
    },
    selectedItem: { // NEW control for initial selection
        control: 'select',
        options: ['none', 'indicator-1', 'indicator-active', 'sub-1'],
        description: 'Set the initially selected item by value.',
        table: { defaultValue: { summary: 'indicator-active' } }
    },
    testColor: { 
        control: 'color', 
        description: 'Placeholder for a test color control',
        table: { disable: true }
    }
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<IndicatorTestArgs>;

export default meta;
type Story = StoryObj<typeof meta> | StoryObj<IndicatorTestArgs>;


// ------------------------------------------------------------------
// 1. REVISED DEFAULT STORY
// ------------------------------------------------------------------

export const Default: Story = {
  render: (args, { globals }) => {
    const [selected, setSelected] = useState<string | null>(null);

    // FIX: Safely fallback to defaultMenuData if args.data is not an array
    const baseData = Array.isArray(args.data) ? args.data : defaultMenuData;
    
    // NEW: Use the revised helper function to apply all global props to data
    const dataWithProps = applyGlobalProps(
      baseData as MenuItemType[], 
      args.indicator, 
      args.size, 
      args.color, 
      args.itemVariant,  // Changed from args.variant
      args.appearance,
      // NEW: Pass adaptive prop
      args.adaptive
    );

    // CRITICAL FIX: Inject a unique class name based on the global radius setting
    const globalRadiusKey = globals.radius || globals.globalRadius || 'default';
    const dynamicClassName = `menu-radius-${globalRadiusKey}`;
    
    // NEW: Determine header/footer visibility based on layoutVariant
    const { showHeader, showFooter } = shouldShowHeaderFooter(args.layoutVariant);

    // NEW: Conditional header and footer
    const headerContent = showHeader ? (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
          D
        </div>
        <div>
          <div className="font-semibold text-sm">Default Menu</div>
          <div className="text-xs text-gray-500">Navigation items</div>
        </div>
      </div>
    ) : undefined;

    const footerContent = showFooter ? (
      <div className="text-xs text-gray-500 text-center">
        v1.0.0 • {dataWithProps.length} items
      </div>
    ) : undefined;
    
    // FIX: Destructure to exclude conflicting props
    const { itemVariant: _itemVariant, layoutVariant, ...menuProps } = args;
    
    return (
      <div className="flex items-start">
        <Menu
          {...menuProps}
          className={cn(args.className, dynamicClassName)} // Apply the dynamic class
          variant={layoutVariant} // Use layoutVariant prop for Menu's variant
          data={dataWithProps} // Pass the dynamic data with embedded styles
          header={headerContent}
          footer={footerContent}
          selectedItemValue={selected} 
          onSelect={(value) => {
            setSelected(value);
            args.onSelect?.(value);
          }}
        />
        <p className="ml-10 text-gray-700">
          Selected: <span className="font-bold">{selected || 'None'}</span>
        </p>
      </div>
    );
  },
  args: {
    data: defaultMenuData, 
    size: 'md',
    color: 'brand',
    itemVariant: 'ghost',  // Changed from variant
    appearance: 'subtle',
    indicator: true, 
    // NEW: Default adaptive to false
    adaptive: false,
    // NEW: Layout variant defaults
    layoutVariant: 'default',
  },
};

// ------------------------------------------------------------------
// 2. REVISED PLAYGROUND STORY
// ------------------------------------------------------------------

// Define the static data used in Playground once, so we can apply the indicator logic
const playgroundBaseData: MenuItemType[] = [
    {
      label: 'Home',
      value: 'home',
      icon: { library: 'lucide', name: 'Home' },
      iconPosition: 'icon-leading',
      size: 'md',
      color: 'brand',
    },
    {
      label: 'Settings',
      value: 'settings',
      icon: { library: 'lucide', name: 'Settings' },
      iconPosition: 'icon-leading',
      children: [
        {
          label: 'Profile',
          value: 'profile',
          icon: { library: 'lucide', name: 'User' },
          iconPosition: 'icon-leading',
        },
        {
          label: 'Preferences',
          value: 'preferences',
          icon: { library: 'lucide', name: 'Sliders' },
          iconPosition: 'icon-leading',
        },
      ],
    },
    {
      label: 'Help',
      value: 'help',
      icon: { library: 'lucide', name: 'HelpCircle' },
      iconPosition: 'icon-trailing',
      size: 'lg',
      color: 'blue',
    },
    {
      label: 'With Badge',
      value: 'badge',
      iconPosition: 'inline-element',
    },
  ];

export const Playground: Story = {
  name: 'Playground (with Size Control)',
  render: (args, { globals }) => {
    const [selected, setSelected] = useState<string | null>(null);
    
    // FIX: Safely fallback to playgroundBaseData if args.data is not an array
    const baseData = Array.isArray(args.data) ? args.data : playgroundBaseData;
    
    // NEW: Use the revised helper function to apply all global props to data
    const dataWithProps = applyGlobalProps(
      baseData as MenuItemType[], 
      args.indicator, 
      args.size, 
      args.color, 
      args.itemVariant, 
      args.appearance,
      // NEW: Pass adaptive prop
      args.adaptive
    );

    // CRITICAL FIX: Inject a unique class name based on the global radius setting
    const globalRadiusKey = globals.radius || globals.globalRadius || 'default';
    const dynamicClassName = `menu-radius-${globalRadiusKey}`;

    // NEW: Determine header/footer visibility based on layoutVariant
    const { showHeader, showFooter } = shouldShowHeaderFooter(args.layoutVariant);

    // NEW: Conditional header and footer
    const headerContent = showHeader ? (
      <div>
        <div className="font-semibold text-sm mb-1">Playground Menu</div>
        <input
          type="search"
          placeholder="Search..."
          className="w-full px-2 py-1 text-xs border border-gray-200 dark:border-neutral-700 rounded bg-white dark:bg-neutral-800 focus:outline-none focus:ring-1 focus:ring-brand-500"
        />
      </div>
    ) : undefined;

    const footerContent = showFooter ? (
      <div className="flex items-center justify-between text-xs">
        <span className="text-gray-500">Playground</span>
        <button className="text-brand-600 hover:text-brand-700 font-medium">
          Reset
        </button>
      </div>
    ) : undefined;

    // FIX: Destructure to exclude conflicting props
    const { itemVariant: _itemVariant, layoutVariant, ...menuProps } = args;

    return (
      <div className="flex items-start">
        <Menu
          {...menuProps}
          className={cn(args.className, dynamicClassName)} // Apply the dynamic class
          variant={layoutVariant} // Use layoutVariant prop for Menu's variant
          data={dataWithProps} // Pass the dynamic data with embedded styles
          header={headerContent}
          footer={footerContent}
          selectedItemValue={selected}
          onSelect={(value) => {
            setSelected(value);
            args.onSelect?.(value);
          }}
        />
        <p className="ml-10 text-gray-700">
          Selected: <span className="font-bold">{selected || 'None'}</span>
        </p>
      </div>
    );
  },
  args: {
    data: playgroundBaseData, 
    size: 'md',
    color: 'brand',
    itemVariant: 'ghost',
    appearance: 'subtle',
    indicator: true, 
    // NEW: Default adaptive to false
    adaptive: false,
    // NEW: Layout variant defaults
    layoutVariant: 'default',
  },
};

// ------------------------------------------------------------------
// 3. REVISED INTERACTIVE STORY
// ------------------------------------------------------------------

export const Interactive: Story = {
  render: (args, { globals }) => {
    const [selected, setSelected] = useState<string | null>(null);

    // FIX: Safely fallback to defaultMenuData if args.data is not an array
    const baseData = Array.isArray(args.data) ? args.data : defaultMenuData;
    
    // NEW: Use the revised helper function to apply all global props to data
    const dataWithProps = applyGlobalProps(
      baseData as MenuItemType[], 
      args.indicator, 
      args.size, 
      args.color, 
      args.itemVariant, 
      args.appearance,
      // NEW: Pass adaptive prop
      args.adaptive
    );

    // CRITICAL FIX: Inject a unique class name based on the global radius setting
    const globalRadiusKey = globals.radius || globals.globalRadius || 'default';
    const dynamicClassName = `menu-radius-${globalRadiusKey}`;

    // NEW: Determine header/footer visibility based on layoutVariant
    const { showHeader, showFooter } = shouldShowHeaderFooter(args.layoutVariant);

    // NEW: Conditional header and footer
    const headerContent = showHeader ? (
      <div className="font-semibold text-sm">Interactive Menu</div>
    ) : undefined;

    const footerContent = showFooter ? (
      <div className="text-xs text-gray-500">
        Click any item to see selection
      </div>
    ) : undefined;

    // FIX: Destructure to exclude conflicting props
    const { itemVariant: _itemVariant, layoutVariant, ...menuProps } = args;

    return (
      <div className="flex items-start">
        <Menu
          {...menuProps} 
          className={cn(args.className, dynamicClassName)} // Apply the dynamic class
          variant={layoutVariant} // Use layoutVariant prop for Menu's variant
          data={dataWithProps} // Pass the dynamic data with embedded styles
          header={headerContent}
          footer={footerContent}
          selectedItemValue={selected} 
          onSelect={(value) => {
            setSelected(value);
            args.onSelect?.(value); // This calls the storybook action
          }}
        />
        <p className="ml-10 text-gray-700">
          Selected: <span className="font-bold">{selected || 'None'}</span>
        </p>
      </div>
    );
  },
  args: {
    data: defaultMenuData, 
    size: 'md',
    color: 'brand',
    itemVariant: 'ghost',
    appearance: 'subtle',
    indicator: true, 
    // NEW: Default adaptive to false
    adaptive: false,
    // NEW: Layout variant defaults
    layoutVariant: 'default',
  },
};

// ------------------------------------------------------------------
// 4. REVISED SETTINGS MENU STORY
// ------------------------------------------------------------------

export const SettingsMenu: Story = {
  render: (args, { globals }) => {
    const [selected, setSelected] = useState<string | null>(null);

    // FIX: Safely fallback to settingsMenuData if args.data is not an array
    const baseData = Array.isArray(args.data) ? args.data : settingsMenuData;
    
    // NEW: Use the revised helper function to apply all global props to data
    const dataWithProps = applyGlobalProps(
      baseData as MenuItemType[], 
      args.indicator, 
      args.size, 
      args.color, 
      args.itemVariant, 
      args.appearance,
      // NEW: Pass adaptive prop
      args.adaptive
    );

    // CRITICAL FIX: Inject a unique class name based on the global radius setting
    const globalRadiusKey = globals.radius || globals.globalRadius || 'default';
    const dynamicClassName = `menu-radius-${globalRadiusKey}`;

    // NEW: Determine header/footer visibility based on layoutVariant
    const { showHeader, showFooter } = shouldShowHeaderFooter(args.layoutVariant);

    // NEW: Conditional header and footer for settings
    const headerContent = showHeader ? (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
          <span className="text-brand-600 dark:text-brand-400 font-bold text-sm">S</span>
        </div>
        <div>
          <div className="font-semibold text-sm">Settings</div>
          <div className="text-xs text-gray-500">Manage preferences</div>
        </div>
      </div>
    ) : undefined;

    const footerContent = showFooter ? (
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-600">Storage</span>
          <span className="font-semibold">2.8 GB / 10 GB</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-neutral-700 rounded-full h-1.5">
          <div className="bg-brand-500 h-1.5 rounded-full" style={{ width: '28%' }}></div>
        </div>
      </div>
    ) : undefined;

    // FIX: Destructure to exclude conflicting props
    const { itemVariant: _itemVariant, layoutVariant, ...menuProps } = args;

    return (
      <div className="flex items-start">
        <Menu
          {...menuProps} 
          className={cn(args.className, dynamicClassName)} // Apply the dynamic class
          variant={layoutVariant} // Use layoutVariant prop for Menu's variant
          data={dataWithProps} // Pass the dynamic data with embedded styles
          header={headerContent}
          footer={footerContent}
          selectedItemValue={selected}
          onSelect={(value) => {
            setSelected(value);
            args.onSelect?.(value); // This calls the storybook action
          }}
        />
        <p className="ml-10 text-gray-700">
          Selected: <span className="font-bold">{selected || 'None'}</span>
        </p>
      </div>
    );
  },
  args: {
    data: settingsMenuData, 
    size: 'md',
    color: 'brand',
    itemVariant: 'ghost',
    appearance: 'subtle',
    indicator: true, 
    // NEW: Default adaptive to false
    adaptive: false,
    // NEW: Layout variant defaults - use 'profile' for settings
    layoutVariant: 'profile',
  },
};

// --------------------------------------------------------
// --- INDICATOR TEST STORY (Only change is using getIndicatorData) ---
// --------------------------------------------------------

/**
 * Story to test the new left-border indicator, hover behavior, 
 * and background suppression logic.
 */
export const IndicatorTest: Story = {
  name: 'Test: Left Border Indicator',
  render: (args, { globals }) => {
    // 1. Initialize selected state based on control
    const [selected, setSelected] = useState<string | null>(
      args.selectedItem === 'none' ? null : args.selectedItem
    );
    
    // --- CORRECTION: Reset state when the control changes ---
    useEffect(() => {
        // Only set if the selected item from args is different from the current state
        const initialValue = args.selectedItem === 'none' ? null : args.selectedItem;
        if (selected !== initialValue) {
            setSelected(initialValue);
        }
    }, [args.selectedItem]);
    // ------------------------------------------------------
    
    // 2. Generate data based on the indicator toggle control
    const dataWithToggle = getIndicatorData(args.indicator);

    // CRITICAL FIX: Inject a unique class name based on the global radius setting
    const globalRadiusKey = globals.radius || globals.globalRadius || 'default';
    const dynamicClassName = `menu-radius-${globalRadiusKey}`;

    // NEW: Determine header/footer visibility based on layoutVariant
    const { showHeader, showFooter } = shouldShowHeaderFooter(args.layoutVariant);

    // NEW: Conditional header and footer for indicator test
    const headerContent = showHeader ? (
      <div className="text-sm font-semibold text-red-600">
        🔴 Indicator Test Mode
      </div>
    ) : undefined;

    const footerContent = showFooter ? (
      <div className="text-xs text-gray-500 italic">
        Toggle indicator control to test
      </div>
    ) : undefined;

    // FIX: Destructure to exclude conflicting props
    const { itemVariant: _itemVariant, layoutVariant, ...menuProps } = args;

    return (
      <div className="flex items-start">
        <Menu
          {...menuProps}
          className={cn(args.className, dynamicClassName)} // Apply the dynamic class
          variant={layoutVariant} // Use layoutVariant prop for Menu's variant
          // Pass the dynamically generated data
          data={dataWithToggle}
          header={headerContent}
          footer={footerContent}
          // Pass the state variable that is reset by the effect
          selectedItemValue={selected} 
          onSelect={(value) => {
            setSelected(value);
            args.onSelect?.(value);
          }}
        />
        <p className="ml-10 text-gray-700">
          Selected: <span className="font-bold">{selected || 'None'}</span>
        </p>
      </div>
    );
  },
  args: {
    size: 'md', // RETAINED in args only for Storybook control visibility
    color: 'red', // RETAINED in args only for Storybook control visibility
    itemVariant: 'ghost', // RETAINED in args only for Storybook control visibility
    appearance: 'strong', // RETAINED in args only for Storybook control visibility
    indicator: true, // Default to indicator ON
    selectedItem: 'indicator-active', // Default to an active indicator item
    // NEW: Default adaptive to true for easier testing
    adaptive: true,
    // NEW: Layout variant defaults
    layoutVariant: 'default',
  },
};
// ------------------------------------------------------------------
// 5. LAYOUT VARIANT SHOWCASE STORIES
// ------------------------------------------------------------------

/**
 * Story demonstrating the 'profile' layout variant
 */
export const ProfileVariant: Story = {
  name: 'Layout: Profile Variant',
  render: (args, { globals }) => {
    const [selected, setSelected] = useState<string | null>(null);

    const profileData: MenuItemType[] = [
      { label: 'Account', value: 'account-h', isSectionHeader: true },
      { label: 'Profile', value: 'profile', icon: { library: 'lucide', name: 'User' } },
      { label: 'Settings', value: 'settings', icon: { library: 'lucide', name: 'Settings' } },
      { label: 'Billing', value: 'billing', icon: { library: 'lucide', name: 'CreditCard' } },
      { label: 'Support', value: 'support-h', isSectionHeader: true },
      { label: 'Help Center', value: 'help', icon: { library: 'lucide', name: 'HelpCircle' } },
      { label: 'Contact', value: 'contact', icon: { library: 'lucide', name: 'Mail' } },
      { label: 'Actions', value: 'actions-h', isSectionHeader: true },
      { label: 'Sign Out', value: 'signout', icon: { library: 'lucide', name: 'LogOut' } },
    ];

    const dataWithProps = applyGlobalProps(
      profileData, 
      args.indicator, 
      args.size, 
      args.color, 
      args.itemVariant, 
      args.appearance,
      args.adaptive
    );

    const globalRadiusKey = globals.radius || globals.globalRadius || 'default';
    const dynamicClassName = `menu-radius-${globalRadiusKey}`;

    return (
      <div className="flex items-start">
        <Menu
          {...args}
          className={cn(args.className, dynamicClassName)}
          variant="profile"
          data={dataWithProps}
          header={
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-semibold">
                JD
              </div>
              <div>
                <div className="font-semibold text-sm">John Doe</div>
                <div className="text-xs text-gray-500">john@example.com</div>
              </div>
            </div>
          }
          footer={
            <button className="w-full text-xs text-center text-brand-600 hover:text-brand-700 font-medium">
              Manage Account
            </button>
          }
          selectedItemValue={selected}
          onSelect={(value) => {
            setSelected(value);
            args.onSelect?.(value);
          }}
        />
        <p className="ml-10 text-gray-700">
          Selected: <span className="font-bold">{selected || 'None'}</span>
        </p>
      </div>
    );
  },
  args: {
    size: 'md',
    color: 'brand',
    itemVariant: 'ghost',
    appearance: 'subtle',
    indicator: false,
    adaptive: false,
  },
};

/**
 * Story demonstrating the 'application' layout variant
 */
export const ApplicationVariant: Story = {
  name: 'Layout: Application Variant',
  render: (args, { globals }) => {
    const [selected, setSelected] = useState<string | null>(null);

    const appData: MenuItemType[] = [
      { label: 'File', value: 'file-h', isSectionHeader: true },
      { label: 'New', value: 'new', icon: { library: 'lucide', name: 'FilePlus' } },
      { label: 'Open', value: 'open', icon: { library: 'lucide', name: 'FolderOpen' } },
      { label: 'Save', value: 'save', icon: { library: 'lucide', name: 'Save' } },
      { label: 'Edit', value: 'edit-h', isSectionHeader: true },
      { label: 'Undo', value: 'undo', icon: { library: 'lucide', name: 'Undo' } },
      { label: 'Redo', value: 'redo', icon: { library: 'lucide', name: 'Redo' } },
      { label: 'Cut', value: 'cut', icon: { library: 'lucide', name: 'Scissors' } },
      { label: 'Copy', value: 'copy', icon: { library: 'lucide', name: 'Copy' } },
      { label: 'Paste', value: 'paste', icon: { library: 'lucide', name: 'Clipboard' } },
      { label: 'View', value: 'view-h', isSectionHeader: true },
      { label: 'Zoom In', value: 'zoom-in', icon: { library: 'lucide', name: 'ZoomIn' } },
      { label: 'Zoom Out', value: 'zoom-out', icon: { library: 'lucide', name: 'ZoomOut' } },
      { label: 'Reset', value: 'reset', icon: { library: 'lucide', name: 'Maximize' } },
    ];

    const dataWithProps = applyGlobalProps(
      appData, 
      args.indicator, 
      args.size, 
      args.color, 
      args.itemVariant, 
      args.appearance,
      args.adaptive
    );

    const globalRadiusKey = globals.radius || globals.globalRadius || 'default';
    const dynamicClassName = `menu-radius-${globalRadiusKey}`;

    return (
      <div className="flex items-start">
        <Menu
          {...args}
          className={cn(args.className, dynamicClassName)}
          variant="application"
          data={dataWithProps}
          header={
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center">
                <span className="text-brand-600 dark:text-brand-400 font-bold text-sm">A</span>
              </div>
              <span className="font-semibold text-sm">My App</span>
            </div>
          }
          footer={
            <div className="text-center text-xs text-gray-500">
              Press ? for keyboard shortcuts
            </div>
          }
          selectedItemValue={selected}
          onSelect={(value) => {
            setSelected(value);
            args.onSelect?.(value);
          }}
        />
        <p className="ml-10 text-gray-700">
          Selected: <span className="font-bold">{selected || 'None'}</span>
        </p>
      </div>
    );
  },
  args: {
    size: 'sm',
    color: 'brand',
    itemVariant: 'ghost',
    appearance: 'subtle',
    indicator: false,
    adaptive: false,
  },
};
