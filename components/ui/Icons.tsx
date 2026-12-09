import type { SVGProps } from "react";

/** Emblema minimalista do Recanto: arco de palco + taça + estrela. */
export function Emblem(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeOpacity=".55" />
      <path d="M9 27V18a11 11 0 0 1 22 0v9" stroke="currentColor" strokeWidth="1.4" />
      <path d="M15 17h10l-5 6.5L15 17Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M20 23.5V29m-3 0h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="m20 8.2.7 1.6 1.7.1-1.3 1.1.4 1.7-1.5-.9-1.5.9.4-1.7-1.3-1.1 1.7-.1.7-1.6Z" fill="currentColor" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4" />
    </svg>
  );
}

export function WazeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
      <path d="M6.5 17.5C4 17 2.5 15 2.5 13c1 0 1.5-.5 1.5-1.5C4 7 7.6 3.5 12.5 3.5S21.5 7 21.5 11.5c0 3.6-2.6 6-5.8 6.3" />
      <circle cx="8.5" cy="19" r="1.7" />
      <circle cx="15.5" cy="19" r="1.7" />
      <path d="M10.2 18.6h3.6M10 11.5c.6 1.3 1.7 2 3 2s2.3-.7 2.8-2" strokeLinecap="round" />
      <circle cx="10" cy="8.5" r=".6" fill="currentColor" />
      <circle cx="15.5" cy="8.5" r=".6" fill="currentColor" />
    </svg>
  );
}
