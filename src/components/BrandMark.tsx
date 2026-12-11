type BrandMarkProps = {
  className?: string;
  title?: string;
};

/** Stylised d20 used as the app logo. Inherits colour from `currentColor`. */
export default function BrandMark({ className, title }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <polygon
        points="32,3 57,17.5 57,46.5 32,61 7,46.5 7,17.5"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="32,14 47,40 17,40"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 3 32 14M57 17.5 47 40M7 17.5 17 40M17 40 7 46.5M47 40 57 46.5M17 40 32 61 47 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeOpacity="0.7"
      />
      <text
        x="32"
        y="35"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        fill="currentColor"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        20
      </text>
    </svg>
  );
}
