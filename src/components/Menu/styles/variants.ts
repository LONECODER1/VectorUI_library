// variants.ts
import { cn } from "../../../utilities";
import type { MenuColor, MenuItemVariant, MenuAppearance, adaptive } from '../types';


// Helper to build class strings
const buildClasses = (...classes: (string | false | undefined)[]): string => {
  return classes.filter(Boolean).join(" ");
};

/**
 * Generates Tailwind CSS classes for Menu Item styling based on color, variant, and appearance.
 * Includes dark mode and state (hover, focus, active) support, conditional on 'adaptive' prop.
 */
export const getMenuColorClasses = (
  paletteName: MenuColor = 'brand',
  variant: MenuItemVariant = 'ghost',
  appearance: MenuAppearance = 'subtle',
  // NEW PROPS
  indicator: boolean = false,
  // ADDED adaptive PROP
  adaptive: boolean = false,
): { itemClasses: string, indicatorLineClasses: string } => { // UPDATED RETURN TYPE

  const stateMaps = {
    // --- GHOST VARIANT (Text color changes based on appearance, subtle BG tint on hover/active) ---
    ghost: {
      // Subtle: Neutral text, light/neutral hover BG
      subtle: {
        // base: { text: "neutral-700", bg: "transparent", darkText: "neutral-300", darkBg: "transparent" },
        hover: { text: "neutral-700", bg: "neutral-100", darkText: "neutral-300", darkBg: "neutral-800" },
        active: { text: "neutral-700", bg: "neutral-200", darkText: "neutral-300", darkBg: "neutral-700" },
      },
      // Strong: Color text, light color-tinted hover BG
      strong: {
        // base: { text: `${paletteName}-700`, bg: "transparent", darkText: `${paletteName}-300`, darkBg: "transparent" },
        hover: { text: `${paletteName}-700`, bg: `${paletteName}-50`, darkText: `${paletteName}-300`, darkBg: `${paletteName}-900` },
        active: { text: `${paletteName}-700`, bg: `${paletteName}-100`, darkText: `${paletteName}-300`, darkBg: `${paletteName}-800` },
      },
    },
    // --- FILLED VARIANT (Solid background on base, changes color intensity on hover/active) ---
    filled: {
      // Subtle: Neutral base BG, stronger neutral hover BG
      subtle: {
        // base: { text: `${paletteName}-700`, bg: `${paletteName}-50`, darkText: "white", darkBg: `${paletteName}-950` },
        hover: { text: "black", bg: `${paletteName}-100`, darkText: "white", darkBg: `${paletteName}-900` },
        active: { text: "black", bg: `${paletteName}-200`, darkText: "white", darkBg: `${paletteName}-800` },
      },
      // Strong: Solid color base BG, text is white/black, intensity changes
      strong: {
        // base: { text: "white", bg: `${paletteName}-500`, darkText: "black", darkBg: `${paletteName}-600` },
        hover: { text: "white", bg: `${paletteName}-600`, darkText: "black", darkBg: `${paletteName}-400` },
        active: { text: "white", bg: `${paletteName}-700`, darkText: "black", darkBg: `${paletteName}-300` },
      },
    },
  };

  const map = stateMaps[variant][appearance];

  // Base Styles
  // const baseStyles = buildClasses(
  //   `bg-${map.base.bg}`,
  //   `text-${map.base.text}`,
  //   // CONDITIONAL DARK MODE
  //   adaptive && `dark:bg-${map.base.darkBg}`,
  //   adaptive && `dark:text-${map.base.darkText}`
  // );

  // Hover/Focus Styles
  const hoverStyles = buildClasses(
    // CONDITIONALLY OMIT hover:bg/dark:hover:bg IF indicator IS TRUE
    !indicator && `hover:bg-${map.hover.bg}`,
    `hover:text-${map.hover.text}`,
    // CONDITIONAL DARK MODE
    adaptive && !indicator && `dark:hover:bg-${map.hover.darkBg}`,
    adaptive && `dark:hover:text-${map.hover.darkText}`,
    // Also conditionally omit focus-visible:bg
    !indicator && `focus-visible:bg-${map.hover.bg}`,
    `focus-visible:text-${map.hover.text}`,
    // CONDITIONAL DARK MODE
    adaptive && !indicator && `dark:focus-visible:bg-${map.hover.darkBg}`,
    adaptive && `dark:focus-visible:text-${map.hover.darkText}`
  );

  // Active/Pressed Styles
  const activeStyles = buildClasses(
    !indicator && `active:bg-${map.active.bg}`,
    `active:text-${map.active.text}`,
    // CONDITIONAL DARK MODE
    adaptive && !indicator && `dark:active:bg-${map.active.darkBg}`,
    adaptive && `dark:active:text-${map.active.darkText}`
  );

  // Combine all item classes
  const itemClasses = buildClasses(hoverStyles, activeStyles);

  // --- Indicator Line Classes (Vertical Line) ---
  let indicatorLineClasses = '';
  if (indicator) {
    indicatorLineClasses = buildClasses(
      // Apply color
      `bg-${paletteName}-500`, 
      // CONDITIONAL DARK MODE
      adaptive && `dark:bg-${paletteName}-500`,
      // Show on hover (using the 'group' class added to <li> in css.ts)
      `group-hover:opacity-100`, 
      `group-active:opacity-100`, 
      `group-focus-visible:opacity-100`, 
      // Ensure base opacity is 0 for non-selected/non-hovered items
      `opacity-0` 
    );
  }

  return {
    itemClasses,
    indicatorLineClasses
  };
};