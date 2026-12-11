export default function Logo() {
  return (
    <span className="flex items-center gap-1" role="img" aria-label="IATech">
      <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
        <path d="M14 0H64V50L50 64H0V14Z" fill="#00f5d4" />
        <path
          d="M12 17H20V47H12ZM24 47L34 17H43L53 47H44.5L38.5 27L32.5 47ZM35.5 40H41.5V47H35.5Z"
          fill="#0a0a0a"
        />
      </svg>
      <span
        className="font-display text-xl font-bold leading-none text-white"
        aria-hidden="true"
      >
        Tech
      </span>
    </span>
  );
}
