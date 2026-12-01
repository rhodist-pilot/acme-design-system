import { useId } from "react";
import styles from "./Checkbox.module.css";

export interface CheckboxProps {
  /** The visible label. */
  label: string;
  /** Whether the box is checked. */
  checked: boolean;
  /** Fires with the new state when the box is toggled. */
  onChange: (checked: boolean) => void;
  /** Prevents toggling. */
  disabled?: boolean;
}

/** A checkbox turns one option on or off, usually inside a form. */
export function Checkbox({ label, checked, onChange, disabled = false }: CheckboxProps) {
  const id = useId();
  return (
    <div className={styles.checkbox}>
      <input
        id={id}
        type="checkbox"
        className={styles.input}
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
      />
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
    </div>
  );
}
