import clsx from "clsx";
import styles from "./IconButton.module.css";

export interface IconButtonProps {
  /** The icon to show. */
  icon: React.ReactNode;
  /** A name for assistive technology. */
  label?: string;
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

/** A square button holding only an icon, for toolbars and dense layouts. */
export function IconButton({
  icon,
  label,
  variant = "ghost",
  disabled = false,
  onClick,
}: IconButtonProps) {
  return (
    <button
      type="button"
      className={clsx(styles.iconButton, styles[variant])}
      disabled={disabled}
      aria-label={label}
      onClick={onClick}
    >
      {icon}
    </button>
  );
}
