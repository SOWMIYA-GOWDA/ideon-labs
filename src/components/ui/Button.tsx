import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

export type ButtonVariant = "primary" | "secondary" | "outline";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

export type ButtonProps = ButtonBaseProps &
  (
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  );

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // Soft Ivory text on Terracotta provides ~5.7:1 contrast (WCAG AA compliant).
  primary:
    "bg-primary text-light border border-primary hover:bg-[#873e1d] active:bg-[#733417]",
  secondary:
    "bg-light text-text border border-text/15 hover:bg-secondary/50 active:bg-secondary/70",
  outline:
    "bg-transparent text-text border border-text hover:bg-text hover:text-light active:bg-dark",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-6 py-3.5 text-base gap-2.5",
};

/**
 * Reusable editorial button supporting primary, secondary, and outline variants with optional icons.
 */
export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-[4px] font-medium tracking-[-0.01em] transition-colors duration-200 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 disabled:pointer-events-none";

  const widthClass = fullWidth ? "w-full" : "";
  const combinedClasses =
    `${baseClasses} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${widthClass} ${className}`.trim();

  const content = (
    <>
      {leftIcon && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {leftIcon}
        </span>
      )}
      <span>{children}</span>
      {rightIcon && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorRest } = rest;
    return (
      <a href={href} className={combinedClasses} {...anchorRest}>
        {content}
      </a>
    );
  }

  const {
    type = "button",
    disabled = false,
    ...buttonRest
  } = rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button
      type={type}
      disabled={disabled}
      className={combinedClasses}
      {...buttonRest}
    >
      {content}
    </button>
  );
}
