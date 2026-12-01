import { useEffect, useId, useRef } from "react";
import { Button } from "../Button/Button.js";
import styles from "./Dialog.module.css";

export interface DialogProps {
  /** Whether the dialog is showing. */
  open: boolean;
  /** The dialog's title, which also names it for assistive technology. */
  title: string;
  /** The dialog's content. */
  children: React.ReactNode;
  /** The label of the confirming action. */
  confirmLabel?: string;
  /** The label of the dismissing action. */
  cancelLabel?: string;
  /** Fires when the confirming action is taken. */
  onConfirm: () => void;
  /** Fires when the dialog is dismissed, by its button or by Escape. */
  onClose: () => void;
}

/**
 * A dialog interrupts the page to ask for a decision. It traps focus while it
 * is open and returns focus to whatever opened it when it closes.
 */
export function Dialog({
  open,
  title,
  children,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onClose,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") onClose();
      }}
    >
      <h2 id={titleId} className={styles.title}>
        {title}
      </h2>
      <div className={styles.body}>{children}</div>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </dialog>
  );
}
