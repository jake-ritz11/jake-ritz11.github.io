/** 16px contact icons. Decorative: every use sits beside a visible label. */
type IconProps = { className?: string };

export function MailIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="1.75"
        y="3.25"
        width="12.5"
        height="9.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M2.5 4.25 8 8.5l5.5-4.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The GitHub mark, from Octicons (MIT). */
export function GitHubIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <mask id="linkedin-cut">
        <rect width="16" height="16" fill="white" />
        <circle cx="4.4" cy="4.4" r="1.35" fill="black" />
        <path
          d="M4.4 7v5.6M8 12.6V7M8 9.6c0-1.5 1-2.6 2.3-2.6s2.2.9 2.2 2.6v3"
          stroke="black"
          strokeWidth="2.1"
          fill="none"
        />
      </mask>
      <rect
        width="16"
        height="16"
        rx="2.5"
        fill="currentColor"
        mask="url(#linkedin-cut)"
      />
    </svg>
  );
}

const STROKE = {
  width: 19,
  height: 19,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** The interface studies' magnifier. */
export function SearchIcon() {
  return (
    <svg {...STROKE}>
      <path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6" />
    </svg>
  );
}

/** The interface studies' theme icon: a moon while the page is light, a sun while it is dark. */
export function ThemeIcon() {
  const props = STROKE;
  return (
    <>
      <svg {...props} className="themed--light">
        <path d="M20.7 14.1A9 9 0 0 1 9.9 3.3a9 9 0 1 0 10.8 10.8Z" />
      </svg>
      <svg {...props} className="themed--dark">
        <path d="M7 12a5 5 0 1 0 10 0 5 5 0 0 0-10 0M12 1v2m0 18v2M0 12h3m18 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" />
      </svg>
    </>
  );
}

/** The ritz mark: an eight-armed asterisk. */
export function RitzMark({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="29"
      height="29"
      viewBox="0 0 30 30"
      aria-hidden="true"
    >
      <path
        stroke="currentColor"
        strokeWidth="4.5"
        d="M15 0v30M0 15h30M4.4 4.4l21.2 21.2M4.4 25.6 25.6 4.4"
      />
    </svg>
  );
}

/** An arrow up and to the right, for links that leave the site. */
export function ArrowUpRightIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 11 11 5M6 5h5v5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
