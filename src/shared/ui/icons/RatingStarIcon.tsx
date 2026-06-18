import type { SVGProps } from 'react';

// Вендорнут из Figma — звезды нет в наборе iconsax. Обводка currentColor.
export function RatingStarIcon({ width = 18, height = 18, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M8.75 0.75L10.316 4.08608C10.8823 5.29239 12.0121 6.13748 13.3293 6.33992L16.75 6.86567L14.1609 9.51735C13.2737 10.4261 12.8707 11.7022 13.0751 12.9557L13.694 16.75L10.6857 15.0864C9.48118 14.4204 8.01882 14.4204 6.81431 15.0864L3.806 16.75L4.42488 12.9557C4.62933 11.7022 4.22635 10.4261 3.33907 9.51735L0.75 6.86567L4.17072 6.33992C5.48786 6.13748 6.6177 5.29239 7.18397 4.08608L8.75 0.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
