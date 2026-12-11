/**
 * Server-safe style helpers (no "use client") so both server and client
 * components can use them.
 */

export type ButtonVariant =
  | "primary"
  | "deep"
  | "outline"
  | "ghost"
  | "sunny"
  | "coral"
  | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = "",
): string {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-55 disabled:cursor-not-allowed active:scale-[0.97] cursor-pointer";
  const sizes: Record<ButtonSize, string> = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3 text-base",
  };
  const variants: Record<ButtonVariant, string> = {
    primary: "bg-primary text-white shadow-sm hover:bg-primary-deep hover:shadow-md",
    deep: "bg-primary-deep text-white shadow-sm hover:bg-charcoal hover:shadow-md",
    outline: "border-2 border-primary text-primary-deep bg-white hover:bg-mint",
    ghost: "text-primary-deep hover:bg-mint",
    sunny: "bg-sunny text-charcoal shadow-sm hover:bg-sunny-deep hover:shadow-md",
    coral: "bg-coral text-white shadow-sm hover:bg-coral-deep hover:shadow-md",
    danger: "bg-coral text-white shadow-sm hover:bg-coral-deep hover:shadow-md",
  };
  return `${base} ${sizes[size]} ${variants[variant]} ${className}`;
}

export const inputClasses =
  "w-full rounded-xl border border-mint-deep bg-white px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/50 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 disabled:bg-mint/50";
