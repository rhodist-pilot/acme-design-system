import { useId } from "react";
import clsx from "clsx";
import styles from "./TextField.module.css";

export interface TextFieldProps {
  /** The visible label. Every field has one. */
  label: string;
  /** The current value. */
  value: string;
  /** Fires with the new value on every edit. */
  onChange: (value: string) => void;
  /** Help shown under the field. */
  hint?: string;
  /** An error message. Setting it marks the field invalid and announces it. */
  error?: string;
  /** The kind of text the field accepts. */
  type?: "text" | "email" | "password" | "search" | "tel" | "url";
  /** Marks the field as required, visibly and for assistive technology. */
  required?: boolean;
  /** Prevents editing. */
  disabled?: boolean;
}

/**
 * A text field collects one line of text, with a label, optional help, and an
 * error message that is announced when it appears.
 */
export function TextField({
  label,
  value,
  onChange,
  hint,
  error,
  type = "text",
  required = false,
  disabled = false,
}: TextFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(" ");

  return (
    <div className={clsx(styles.field, error && styles.invalid)}>
      <label className={styles.label} htmlFor={id}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      <input
        id={id}
        className={styles.input}
        type={type}
        value={value}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {hint ? (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
