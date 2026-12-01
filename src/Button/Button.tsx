import { forwardRef } from "react";
import clsx from "clsx";
import styles from "./Button.module.css";

export interface ButtonProps {
  /** The button's label. */
  children: React.ReactNode;
  /** Visual emphasis. Use one primary button per view. */
  variant?: "primary" | "secondary" | "danger";
  /** The button's height and padding. */
  size?: "small" | "medium" | "large";
  /** Prevents interaction and dims the button. */
  disabled?: boolean;
  /** Shows a spinner and blocks further activation until the work finishes. */
  loading?: boolean;
  /** Stretches the button to the width of its container. */
  fullWidth?: boolean;
  /** Fires when the button is activated by pointer or keyboard. */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** Additional class names applied to the root element. */
  className?: string;
}

/**
 * A button starts an action on the current page: saving, submitting,
 * confirming, opening a dialog. To go to another page, use a link, so the
 * browser's own affordances keep working.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    children,
    variant = "primary",
    size = "medium",
    disabled = false,
    loading = false,
    fullWidth = false,
    onClick,
    className,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      className={clsx(
        styles.button,
        styles[variant],
        styles[size],
        fullWidth && styles.fullWidth,
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      onClick={onClick}
      {...rest}
    >
      {loading ? <span className={styles.spinner} aria-hidden="true" /> : null}
      <span className={styles.label}>{children}</span>
    </button>
  );
});
