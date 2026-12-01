import { useId, useState } from "react";
import styles from "./Tooltip.module.css";

export interface TooltipProps {
  /** The tooltip's content. May contain formatting. */
  content: string;
  /** The element the tooltip describes. */
  children: React.ReactNode;
}

/** A tooltip explains the element it is attached to, on hover and on focus. */
export function Tooltip({ content, children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <span
      className={styles.anchor}
      aria-describedby={open ? id : undefined}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open ? (
        <span
          id={id}
          role="tooltip"
          className={styles.tooltip}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      ) : null}
    </span>
  );
}
