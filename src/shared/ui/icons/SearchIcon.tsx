import type { SVGProps } from 'react';

// Вендорнут из Figma (глиф iconsax отличается); обводка currentColor — цвет задаёт MUI color.
export function SearchIcon({ width = 20, height = 20, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <ellipse
        cx="8.70566"
        cy="8.59574"
        rx="7.70566"
        ry="7.59574"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.1841 14.2539L19.0001 19.0012"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
