interface PdfIconProps {
  className?: string;
}

export function PdfIcon({ className = "h-5 w-5 shrink-0" }: PdfIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"
        fill="#FEE2E2"
        stroke="#DC2626"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 2v5h5"
        stroke="#DC2626"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="6.5" y="12.5" width="11" height="6" rx="1.5" fill="#DC2626" />
      <text
        x="12"
        y="17"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="4.6"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        PDF
      </text>
    </svg>
  );
}
