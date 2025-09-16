import type { SVGProps } from "react";

export function QrCodeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M4 4h6v6H4zm8 0h6v6h-6zM4 14h6v6H4zm13.5-2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
      <path d="M14 14h2v2h-2zm2 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zm2-4h2v2h-2z" />
      <path d="M16 4h-2v2h2V4z" />
      <path d="M6 4H4v2h2V4z" />
      <path d="M6 14H4v2h2v-2z" />
      <path d="M4 6H2V4h2v2z" />
      <path d="M14 6h2V4h-2v2z" />
      <path d="M18 4v2h2V4h-2z" />
      <path d="M4 16H2v-2h2v2z" />
      <path d="M14 20v-2h2v2h-2z" />
      <path d="M18 14h2v2h-2z" />
      <path d="M20 14h-2v2h2v-2z" />
      <path d="M14 14h2v2h2v-2h-2v-2h-2v2z" />
    </svg>
  );
}
