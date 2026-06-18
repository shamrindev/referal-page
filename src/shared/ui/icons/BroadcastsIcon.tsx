import type { SVGProps } from 'react';

// Вендорнут из Figma: iconsax под именем Velas даёт другой глиф. Обводка currentColor.
export function BroadcastsIcon({ width = 24, height = 24, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M4 20L4 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 19.0722L8 5.90378C8 5.16306 8.82051 4.75155 9.39487 5.16306L19.5692 11.7473C20.1436 12.0765 20.1436 12.8995 19.5692 13.311L9.39487 19.8952C8.73846 20.2244 8 19.7306 8 19.0722Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
