import React from "react";

export function SignatureMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 128 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 28.5C12.5 17 18.2 7.5 22.8 7.5C25.2 7.5 23.4 20.5 21.8 28M12.2 21.5H25.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31.5 19.5C29.8 24.5 27.6 31.5 23.8 33.2C21.5 34.2 19.8 32.8 21.2 30.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M37.5 21C35.2 21 33.5 23 33.8 25.2C34.1 27.1 36.2 27.6 38.4 26.2C40.5 24.8 40.2 21 37.5 21Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M49.5 26.5C53.2 21.2 57.5 13 61.5 10.5C63.6 9.2 63.4 17.8 62.6 25.8M53.2 21.2C56.8 20.6 60.4 20.4 64.2 20.4"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path
        d="M69.2 10.8C68.2 16.4 67.8 21.6 68.4 26.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M73.5 23.5C76.2 23.4 79.4 22.1 79.6 20.2C79.8 18.6 77.6 18.2 75.8 19.4C73.8 20.8 73.6 24.5 76.2 25.8C78.8 27 81.8 25.4 83.6 23"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M86.2 19.5L92.8 25.8M93.2 19.2L85.8 26.2"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M97 24.2C104.5 22.4 113.2 21.5 121 21.8"
        stroke="#8A9678"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  );
}
