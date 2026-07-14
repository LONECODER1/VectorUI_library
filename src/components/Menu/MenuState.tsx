import React from 'react';
import { useMenuStyles } from './styles/css';


interface MenuStateProps {
  loading?: boolean;
  message?: string;
  className?: string;
  loaderConfig?: {
    name?: string;
    size?: number;
    color?: string;
    strokeWidth?: number;
  }
}

export const MenuState: React.FC<MenuStateProps> = ({
  loading = false,
  message = "No options available",
  className,
  loaderConfig = {
    name: "ring",
    size: 20,
    color: "currentColor", 
    strokeWidth: 2
  }
}) => {
  const styles = useMenuStyles({ className });

  const loader = null;

  // Extract conditional logic above JSX
  const content = loading ? (
    <div className={styles.flexItemClass}>
      {loader}
    </div>
  ) : (
    <span>{message}</span>
  );

  return (
    <div className={styles.emptyStateClass}>
      {content}
    </div>
  );
};