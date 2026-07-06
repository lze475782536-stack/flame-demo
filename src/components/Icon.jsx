export function ArrowIcon({ className = 'text-[10px]' }) {
  return (
    <span aria-hidden="true" className={className}>
      ↗
    </span>
  );
}

export function CubeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-8 w-8 text-neutral-700 transition duration-300 group-hover:text-neutral-500"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  );
}

export function FlameIcon({ className = 'h-7 w-7 text-neutral-800', inner = false, opacity = '0.25' }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="currentColor">
      <path
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
        opacity={opacity}
      />
      {inner && <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" fill="#09090A" />}
    </svg>
  );
}

export function GlobeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 opacity-70 transition duration-300 group-hover:rotate-12 group-hover:opacity-100"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-.738.09-1.454.257-2.135"
      />
    </svg>
  );
}
