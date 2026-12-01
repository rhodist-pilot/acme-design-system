import styles from "./Avatar.module.css";

export interface AvatarProps {
  /** The person's name. Their initials are shown when there is no image. */
  name: string;
  /** A photo of the person. */
  src?: string;
  size?: "small" | "medium" | "large";
}

/** An avatar shows who someone is: their photo, or their initials. */
export function Avatar({ name, src, size = "medium" }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span className={`${styles.avatar} ${styles[size]}`}>
      {src ? <img className={styles.image} src={src} /> : initials}
    </span>
  );
}
