import type { ElementType, HTMLAttributes, ReactNode } from "react";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}

/**
 * Centers page content within a 1280px maximum width with responsive horizontal padding.
 */
export function Container({
  children,
  as: Component = "div",
  className = "",
  ...rest
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
