"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Loader2, X } from "lucide-react";
import { useEffect } from "react";

import { ORDER_STATUS_LABELS } from "@/config/brand";
import { TurtleMascot } from "@/components/shared/TurtleMascot";
import {
  buttonClasses,
  inputClasses,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/shared/styles";
import type { OrderStatus } from "@/types";

// Re-export server-safe helpers for client consumers.
export { buttonClasses, inputClasses } from "@/components/shared/styles";
export type { ButtonSize, ButtonVariant } from "@/components/shared/styles";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  className = "",
  children,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={buttonClasses(variant, size, className)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}

/* ── Badges ────────────────────────────────────────────────── */

export function Badge({
  children,
  tone = "mint",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "mint" | "primary" | "sunny" | "coral" | "charcoal" | "outline";
  className?: string;
}) {
  const tones = {
    mint: "bg-mint text-primary-deep",
    primary: "bg-primary text-white",
    sunny: "bg-sunny/90 text-charcoal",
    coral: "bg-coral/90 text-white",
    charcoal: "bg-charcoal text-white",
    outline: "border border-primary-soft text-primary-deep bg-white",
  } as const;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

const ORDER_STATUS_TONES: Record<
  OrderStatus,
  { tone: "sunny" | "coral" | "primary" | "mint" | "charcoal"; dot: string }
> = {
  pending: { tone: "sunny", dot: "bg-sunny-deep" },
  awaiting_payment: { tone: "coral", dot: "bg-coral-deep" },
  paid: { tone: "primary", dot: "bg-primary" },
  confirmed: { tone: "mint", dot: "bg-primary-deep" },
  cancelled: { tone: "charcoal", dot: "bg-charcoal-soft" },
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const conf = ORDER_STATUS_TONES[status];
  const tones: Record<string, string> = {
    sunny: "bg-sunny/20 text-[#8a6d14] border-sunny/50",
    coral: "bg-coral/15 text-coral-deep border-coral/40",
    primary: "bg-primary/10 text-primary-deep border-primary/30",
    mint: "bg-mint text-primary-deep border-primary-soft",
    charcoal: "bg-charcoal/10 text-charcoal border-charcoal/25",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${tones[conf.tone]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${conf.dot}`} />
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}

/* ── Form controls ─────────────────────────────────────────── */

export function Field({
  label,
  htmlFor,
  error,
  required,
  hint,
  children,
  className = "",
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`w-full ${className}`}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-semibold text-charcoal"
      >
        {label}
        {required && <span className="ml-0.5 text-coral-deep">*</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-charcoal-soft">{hint}</p>}
      {error && (
        <p className="mt-1 text-xs font-medium text-coral-deep" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const { className = "", ...rest } = props;
  return <input className={`${inputClasses} ${className}`} {...rest} />;
}

export function TextArea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>,
) {
  const { className = "", ...rest } = props;
  return (
    <textarea className={`${inputClasses} min-h-[96px] resize-y ${className}`} {...rest} />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const { className = "", children, ...rest } = props;
  return (
    <select className={`${inputClasses} cursor-pointer ${className}`} {...rest}>
      {children}
    </select>
  );
}

/* ── Modal ─────────────────────────────────────────────────── */

export function Modal({
  open,
  onClose,
  title,
  children,
  size = "md",
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
}) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const widths = { sm: "max-w-md", md: "max-w-xl", lg: "max-w-3xl" };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[90] flex items-end justify-center bg-charcoal/45 p-4 backdrop-blur-[2px] sm:items-center"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`flex max-h-[88vh] w-full ${widths[size]} flex-col overflow-hidden rounded-xl2 bg-white shadow-card-hover`}
            onClick={(e) => e.stopPropagation()}
          >
            {title && (
              <div className="flex items-center justify-between border-b border-mint px-5 py-4">
                <h3 className="font-heading text-lg font-bold text-charcoal">{title}</h3>
                <button
                  onClick={onClose}
                  aria-label="Tutup"
                  className="rounded-full p-1.5 text-charcoal-soft transition hover:bg-mint hover:text-charcoal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            )}
            <div className="overflow-y-auto px-5 py-4">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Ya, Lanjutkan",
  cancelLabel = "Batal",
  tone = "danger",
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "danger" | "primary";
}) {
  return (
    <Modal open={open} onClose={onClose} size="sm">
      <div className="pb-1 pt-2 text-center sm:text-left">
        <h3 className="font-heading text-lg font-bold text-charcoal">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{message}</p>
        <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={onClose} type="button">
            {cancelLabel}
          </Button>
          <Button
            variant={tone === "danger" ? "coral" : "primary"}
            onClick={() => {
              onConfirm();
              onClose();
            }}
            type="button"
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

/* ── States ────────────────────────────────────────────────── */

export function Spinner({
  className = "",
  label = "Memuat...",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div className={`flex items-center justify-center gap-2 py-8 ${className}`} role="status">
      <Loader2 className="h-5 w-5 animate-spin text-primary" />
      <span className="text-sm text-charcoal-soft">{label}</span>
    </div>
  );
}

export function EmptyState({
  mascotSize = 140,
  title,
  description,
  action,
}: {
  mascotSize?: number;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <TurtlePeek size={mascotSize} />
      <h3 className="mt-2 font-heading text-lg font-bold text-charcoal">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-charcoal-soft">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

function TurtlePeek({ size }: { size: number }) {
  return <TurtleMascot size={size} mood="happy" />;
}

/* ── Section heading ───────────────────────────────────────── */

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignment =
    align === "center" ? "items-center text-center" : "items-start text-left";
  return (
    <div className={`flex flex-col ${alignment} gap-2`}>
      {eyebrow && (
        <span className="inline-flex items-center rounded-full bg-mint px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-deep">
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-sm leading-relaxed text-charcoal-soft sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
