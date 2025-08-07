import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14.5 22a8 8 0 0 0-11-5.5 8 8 0 0 0-3 5.5" />
      <path d="M12 14v- архитектура-8" />
      <path d="M9 9l3-3 3 3" />
      <path d="M19 16l-2-2" />
      <path d="m22 19-5-5" />
      <path d="M16 22h6" />
    </svg>
  );
}
