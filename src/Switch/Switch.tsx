import clsx from "clsx";
import styles from "./Switch.module.css";

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

/** A switch turns a setting on or off immediately, without a save step. */
export function Switch({ checked, onChange, label, disabled = false }: SwitchProps) {
  return (
    <div className={styles.row}>
      <div
        className={clsx(styles.track, checked && styles.on, disabled && styles.disabled)}
        role="switch"
        aria-checked={checked}
        onClick={() => {
          if (!disabled) onChange(!checked);
        }}
      >
        <span className={styles.thumb} />
      </div>
      {label ? <span className={styles.label}>{label}</span> : null}
    </div>
  );
}
