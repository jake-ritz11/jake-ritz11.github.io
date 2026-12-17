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

/** The Ritz Studios logo: the R mark of five dots and a bar, then "Ritz", from the studio's vector file. */
export function RitzLogo({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 139.03 44.01"
      fill="currentColor"
      aria-hidden="true"
    >
      <circle cx="6.745" cy="6.745" r="6.745" />
      <circle cx="22.211" cy="6.745" r="6.745" />
      <circle cx="37.656" cy="6.745" r="6.745" />
      <circle cx="6.745" cy="22.054" r="6.745" />
      <circle cx="6.745" cy="36.998" r="6.745" />
      <path d="M15.381 25.727 29.088 43.741h15.314L30.696 25.727Z" />
      <g transform="translate(-32.451 -155.15)">
        <path d="m 120.21466,198.40877 -10.41037,-11.73623 c 6.53104,-1.32585 8.69168,-6.08909 8.69168,-10.80322 0,-5.94177 -4.27218,-11.34338 -12.3746,-11.39249 -5.45072,0 -10.901436,-0.0491 -16.352153,-0.0491 v 34.42299 h 6.481934 v -11.4907 h 6.236409 l 10.01753,11.4907 h 7.70957 z m -14.09329,-27.89196 c 4.07576,0 5.89267,2.74992 5.89267,5.49983 0,2.74991 -1.7678,5.49982 -5.89267,5.49982 h -9.870219 v -10.99965 z" />
        <path d="m 128.45366,174.54347 v 24.30725 h -5.99088 v -24.30725 z m -6.53104,-6.72746 c 0,4.66503 7.0712,4.66503 7.0712,0 0,-4.66503 -7.0712,-4.66503 -7.0712,0 z" />
        <path d="m 135.51565,168.45438 v 6.23641 h -4.51771 v 5.15608 h 4.51771 v 10.45949 c 0,6.03998 3.43739,9.03542 8.69169,8.839 1.8169,-0.0491 3.24097,-0.34374 4.95966,-1.03122 l -1.66959,-5.10698 c -0.8839,0.44195 -1.96422,0.73658 -2.89723,0.73658 -1.86601,0 -3.14275,-1.12942 -3.14275,-3.43738 v -10.45949 h 6.72746 v -5.15608 h -6.67836 v -6.87478 z" />
        <path d="m 151.9875,174.64168 v 5.45072 h 10.70501 l -11.58891,16.25394 v 2.50438 h 20.37881 v -5.89266 H 160.23723 L 171.3842,177.4898 v -2.84812 z" />
      </g>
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
