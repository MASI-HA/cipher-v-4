"use client";

import React from "react";

/**
 * Glitch text — CSS-based RGB-split glitch effect.
 * Use `data-text` attribute (required) for the pseudo-elements.
 */
export function GlitchText({
  text,
  className = "",
  as: Tag = "span",
}: {
  text: string;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}) {
  const Component = Tag as React.ElementType;
  return (
    <Component
      data-text={text}
      className={`glitch-text ${className}`}
    >
      {text}
    </Component>
  );
}
