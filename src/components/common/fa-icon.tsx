"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import type { ComponentType } from "react";

export interface FaIconProps {
  className?: string;
  size?: number;
}

/**
 * Wraps a Font Awesome IconDefinition into a React component
 * that accepts `className` and `size` props — matching the
 * pattern used throughout the portfolio (previously Lucide).
 */
export function createFaIcon(icon: IconDefinition): ComponentType<FaIconProps> {
  const Wrapped = ({ className, size }: FaIconProps) => (
    <FontAwesomeIcon
      icon={icon}
      className={className}
      style={size ? { width: size, height: size } : undefined}
    />
  );
  Wrapped.displayName = `FaIcon(${icon.iconName})`;
  return Wrapped;
}
