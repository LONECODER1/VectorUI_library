import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MenuItem, MenuItemProps } from '../MenuItem'; // Import both component and props interface
import type { MenuItemType, MenuColor, MenuAppearance, MenuSize } from '../types'; 
import { cn } from '../../../utilities';

// --- Custom Props for the Wrapper to Expose Controls ---
type MenuItemWrapperProps = Omit<MenuItemProps, 'onItemSelect' | 'item' | 'selected'> & {
    initialItem: MenuItemType;
    isSubmenu?: boolean;
    indicator?: boolean; 
    globalRadiusKey?: string;
    adaptive?: boolean;
};

// --- Wrapper Component for Standalone Testing ---
const MenuItemStoryWrapper: React.FC<MenuItemWrapperProps> = ({ 
    initialItem, 
    isSubmenu = false, 
    indicator, 
    globalRadiusKey,
    ...args 
}) => {
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (value: string) => {
    setSelected(value);
    console.log(`Item selected: ${value}`); 
  };
  
  const itemData: MenuItemType = {
      ...initialItem,
      ...(indicator !== undefined && { indicator }), // Apply indicator from args if it's a control
  };
    
  return (
    <div 
      key={globalRadiusKey} // ✅ FIX: Force remount when global radius changes
      className={cn(
        "w-72 bg-white shadow-xl rounded-lg overflow-hidden",
        isSubmenu ? 'p-0' : 'p-2'
      )}
    >
      <ul className={cn(
        "space-y-0.5",
        isSubmenu && "ml-4 border-l pl-2 py-1"
      )}>
        <MenuItem
          {...args}
          item={itemData}
          onItemSelect={handleSelect}
          selected={selected === itemData.value}
        />
        {args.children}
      </ul>
      <p className="p-2 text-xs text-gray-500 border-t mt-2">
        Selected Value: <span className="font-mono text-sm">{selected || 'None'}</span>
      </p>
    </div>
  );
};


// --- Storybook Metadata ---
const meta: Meta<typeof MenuItemStoryWrapper> = { 
  title: 'Components/MenuItem',
  component: MenuItemStoryWrapper,
  tags: ['autodocs'],
  argTypes: {
    initialItem: {
      control: 'object',
      description: 'The base data object for the menu item.',
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg'],
      description: 'Size of the menu item (overrides item.size).',
      table: { defaultValue: { summary: 'md' } },
    },
    color: {
      control: { type: 'text' },
      description: 'Color theme (overrides item.color).',
      table: { defaultValue: { summary: 'brand' } },
    },
    variant: {
      control: { type: 'select' },
      options: ['ghost', 'filled'],
      description: 'Visual style variant (overrides item.variant).',
      table: { defaultValue: { summary: 'ghost' } },
    },
    appearance: {
      control: { type: 'select' },
      options: ['subtle', 'strong'],
      description: 'Intensity/appearance (overrides item.appearance).',
      table: { defaultValue: { summary: 'subtle' } },
    },
    isSubmenu: {
      control: 'boolean',
      description: 'Visual wrapper adjustment for simulating a submenu item.',
      table: { defaultValue: { summary: 'false' } }
    },
    indicator: {
        control: 'boolean',
        description: 'Toggles the left border indicator feature for this item.',
        table: {
            type: { summary: 'boolean' },
            defaultValue: { summary: 'false' },
        }
    },
    adaptive: {
        control: 'boolean',
        description: 'add dark styles when true',
        table: {
            type: { summary: 'boolean' },
            defaultValue: { summary: 'false' },
        }
    },
    
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof MenuItemStoryWrapper>;

export default meta;
type Story = StoryObj<typeof MenuItemStoryWrapper>;

// --- Story Data (Adjusted for `MenuItemType` structure) ---
const iconLeadingItem: MenuItemType = {
  label: 'Item with Icon',
  value: 'icon-lead',
  icon: { library: 'lucide', name: 'User' },
  iconPosition: 'icon-leading',
};

const baseIndicatorItem: MenuItemType = {
  label: 'Item with Indicator',
  value: 'indicator-item',
  icon: { library: 'lucide', name: 'Activity' },
  iconPosition: 'icon-leading',
};

const badgeItem: MenuItemType = {
  label: 'Item with Badge',
  value: 'badge-item',
  iconPosition: 'inline-element', // Triggers the badge rendering logic
};

// --- Stories ---

export const DefaultItem: Story = {
  name: 'Default: Ghost Subtle',
  render: (args, { globals }) => {
      const radiusKey = globals.radius || globals.globalRadius || 'default';

      return (
          <MenuItemStoryWrapper 
              {...args} 
              initialItem={args.initialItem}
              globalRadiusKey={radiusKey}
          />
      );
  },
  args: {
    initialItem: iconLeadingItem,
    size: 'md',
    color: 'brand',
    variant: 'ghost',
    appearance: 'subtle',
  },
};

export const FilledStrong: Story = {
  name: 'Filled Strong (Red)',
  render: (args, { globals }) => {
      const radiusKey = globals.radius || globals.globalRadius || 'default';
      return (
          <MenuItemStoryWrapper 
              {...args} 
              initialItem={{ ...args.initialItem, label: 'Filled & Strong' }} 
              globalRadiusKey={radiusKey}
          />
      );
  },
  args: {
    initialItem: { ...iconLeadingItem, label: 'Filled & Strong' },
    size: 'md',
    color: 'red',
    variant: 'filled',
    appearance: 'strong',
  },
};

export const SizeVariations: Story = {
  name: 'Size Variations',
  render: (args, { globals }) => {
    const radiusKey = globals.radius || globals.globalRadius || 'default';
    return (
      <div className="flex flex-col gap-4">
        {/* XS */}
        <MenuItemStoryWrapper {...args} initialItem={{ ...iconLeadingItem, label: 'XS Size' }} size="xs" globalRadiusKey={radiusKey} />
        {/* SM */}
        <MenuItemStoryWrapper {...args} initialItem={{ ...iconLeadingItem, label: 'SM Size' }} size="sm" globalRadiusKey={radiusKey} />
        {/* MD */}
        <MenuItemStoryWrapper {...args} initialItem={{ ...iconLeadingItem, label: 'MD Size' }} size="md" globalRadiusKey={radiusKey} />
        {/* LG */}
        <MenuItemStoryWrapper {...args} initialItem={{ ...iconLeadingItem, label: 'LG Size' }} size="lg" globalRadiusKey={radiusKey} />
      </div>
    );
  },
  args: {
    color: 'blue',
    variant: 'ghost',
    appearance: 'strong',
  },
};

export const IndicatorAndSelection: Story = {
  name: 'Indicator Feature (Selected & Hover)',
  render: (args, { globals }) => {
      const radiusKey = globals.radius || globals.globalRadius || 'default';
      return (
          <div className="flex flex-col gap-4">
              <div className="font-bold text-sm text-gray-700">1. Default State (Indicator Enabled via Control)</div>
              <MenuItemStoryWrapper {...args} 
                  initialItem={{ ...baseIndicatorItem, label: 'Hover me' }} 
                  globalRadiusKey={radiusKey}
              />
              
              <div className="font-bold text-sm text-gray-700 mt-4">2. Selected State (Simulated)</div>
              <MenuItemStoryWrapper 
                  {...args} 
                  initialItem={{ ...baseIndicatorItem, value: 'pre-selected', label: 'Selected Item (Look Left)' }} 
                  globalRadiusKey={radiusKey}
              />
          </div>
      );
  },
  args: {
    color: 'green',
    variant: 'ghost',
    appearance: 'strong',
    indicator: true,
  },
};

export const BadgeElement: Story = {
  name: 'Item with Inline Element (Badge)',
  render: (args, { globals }) => {
      const radiusKey = globals.radius || globals.globalRadius || 'default';
      return (
          <MenuItemStoryWrapper 
              {...args} 
              initialItem={args.initialItem}
              globalRadiusKey={radiusKey}
          />
      );
  },
  args: {
    initialItem: badgeItem,
    size: 'md',
    color: 'purple',
    variant: 'ghost',
    appearance: 'subtle',
  },
};