"use client";

import { useEffect, useRef, type ReactNode } from "react";

type PanelDialogProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  variant: "drawer" | "full";
  className?: string;
  children: ReactNode;
};

/**
 * Native modal dialog: gives us a focus trap, Escape-to-close and focus
 * return to the trigger for free.
 */
export function PanelDialog({ open, onClose, label, variant, className = "", children }: PanelDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add("has-modal");
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) document.documentElement.classList.remove("has-modal");
  }, [open]);

  useEffect(() => () => document.documentElement.classList.remove("has-modal"), []);

  const layout =
    variant === "drawer"
      ? "panel-drawer ml-auto h-dvh w-full pb-[env(safe-area-inset-bottom)] sm:max-w-[28rem]"
      : "panel-full h-dvh w-full max-w-none pb-[env(safe-area-inset-bottom)] bg-cloud";

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`panel ${layout} ${className}`}
    >
      {children}
    </dialog>
  );
}
