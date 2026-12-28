import React from 'react';

interface HydraulicLogoProps {
  className?: string;
}

export const HydraulicLogo: React.FC<HydraulicLogoProps> = ({className = ''}) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer precision gear ring */}
        <path
          d="M15.6 2.5H20.4L21.3 6.1C22.4 6.4 23.4 6.8 24.4 7.4L27.6 5.4L31 8.8L29 12C29.6 13 30 14 30.3 15.1L33.9 16V20.8L30.3 21.7C30 22.8 29.6 23.8 29 24.8L31 28L27.6 31.4L24.4 29.4C23.4 30 22.4 30.4 21.3 30.7L20.4 34.3H15.6L14.7 30.7C13.6 30.4 12.6 30 11.6 29.4L8.4 31.4L5 28L7 24.8C6.4 23.8 6 22.8 5.7 21.7L2.1 20.8V16L5.7 15.1C6 14 6.4 13 7 12L5 8.8L8.4 5.4L11.6 7.4C12.6 6.8 13.6 6.4 14.7 6.1L15.6 2.5Z"
          fill="#F59E0B"
        />
        {/* Inner deep slate bore */}
        <circle cx="18" cy="18.4" r="9.2" fill="#0F172A" />
        {/* Hydraulic piston cylinder diagonal */}
        <rect
          x="14.5"
          y="10.2"
          width="7"
          height="11.2"
          rx="1.2"
          fill="#F8FAFC"
          transform="rotate(35 18 18.4)"
        />
        {/* Piston rod */}
        <rect
          x="16.5"
          y="20.2"
          width="3"
          height="6.2"
          rx="0.8"
          fill="#F59E0B"
          transform="rotate(35 18 18.4)"
        />
        {/* Piston seal groove */}
        <line
          x1="14.6"
          y1="15.2"
          x2="21.4"
          y2="15.2"
          stroke="#0F172A"
          strokeWidth="1.6"
          transform="rotate(35 18 18.4)"
        />
      </svg>
      <span className="font-display text-2xl font-extrabold tracking-[0.06em] text-white leading-none">
        R A J <span className="text-amber-400">HYDRAULIC</span>
      </span>
    </span>
  );
};
