import styles from "./site.module.css";

// Two pieces that slide together on hover: the body has a tab, the end a socket.
export default function JointLink({
  href,
  tone,
  children,
}: {
  href: string;
  tone: "light" | "dark";
  children: React.ReactNode;
}) {
  return (
    <a href={href} className={styles.joint} data-tone={tone}>
      <span className={styles.jointBody}>{children}</span>
      <span className={styles.jointEnd} aria-hidden="true">
        <svg viewBox="0 0 20 20" width="20" height="20">
          <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </span>
    </a>
  );
}
