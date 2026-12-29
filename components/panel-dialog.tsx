"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

type PanelDialogProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  variant: "drawer" | "full" | "sheet";
  className?: string;
  children: ReactNode;
};

/**
 * Native modal dialog: gives us a focus trap, Escape-to-close and focus
 * return to the trigger for free.
 */
export function PanelDialog({ open, onClose, label, variant, className = "", children }: PanelDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // Close before React removes the dialog so the browser can restore focus.
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    dialog.showModal();
    document.documentElement.classList.add("has-modal");
    return () => {
      dialog.close();
      document.documentElement.classList.remove("has-modal");
    };
  }, [open]);

  const layout =
    variant === "sheet" ? "panel-sheet" : variant === "drawer"
      ? "panel-drawer ml-auto h-dvh w-full pb-[env(safe-area-inset-bottom)] sm:max-w-[28rem]"
      : "panel-full h-dvh w-full max-w-none pb-[env(safe-area-inset-bottom)] bg-cloud";

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`panel ${layout} ${className}`}
    >
      {open && children}
    </dialog>
  );
}
