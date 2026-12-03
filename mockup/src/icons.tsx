// Small line icons drawn inline (no icon library, no emoji).
type P = { size?: number };
const s = (size = 18) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

export const IconCheck = ({ size }: P) => (<svg {...s(size)}><path d="M20 6 9 17l-5-5" /></svg>);
export const IconX = ({ size }: P) => (<svg {...s(size)}><path d="M18 6 6 18M6 6l12 12" /></svg>);
export const IconQuote = ({ size }: P) => (<svg {...s(size)}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M8 9h8M8 13h5" /></svg>);
export const IconDoc = ({ size }: P) => (<svg {...s(size)}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h6" /></svg>);
export const IconBulb = ({ size }: P) => (<svg {...s(size)}><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" /></svg>);
export const IconLock = ({ size }: P) => (<svg {...s(size)}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>);
export const IconShield = ({ size }: P) => (<svg {...s(size)}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>);
export const IconSend = ({ size }: P) => (<svg {...s(size)}><path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" /></svg>);
export const IconMic = ({ size }: P) => (<svg {...s(size)}><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0M12 17v5" /></svg>);
export const IconArrow = ({ size }: P) => (<svg {...s(size)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const IconBack = ({ size }: P) => (<svg {...s(size)}><path d="M19 12H5M11 18l-6-6 6-6" /></svg>);
export const IconSearch = ({ size }: P) => (<svg {...s(size)}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>);
export const IconUsers = ({ size }: P) => (<svg {...s(size)}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></svg>);
export const IconInfo = ({ size }: P) => (<svg {...s(size)}><circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" /></svg>);
export const IconRefresh = ({ size }: P) => (<svg {...s(size)}><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5" /></svg>);
export const IconGrid = ({ size }: P) => (<svg {...s(size)}><rect x="3" y="3" width="7" height="9" rx="1" /><rect x="14" y="3" width="7" height="5" rx="1" /><rect x="14" y="12" width="7" height="9" rx="1" /><rect x="3" y="16" width="7" height="5" rx="1" /></svg>);
export const IconChat = ({ size }: P) => (<svg {...s(size)}><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z" /></svg>);
export const IconList = ({ size }: P) => (<svg {...s(size)}><path d="M9 6h11M9 12h11M9 18h11" /><path d="m3 6 1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2" /></svg>);
export const IconSwap = ({ size }: P) => (<svg {...s(size)}><path d="M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7" /></svg>);
export const IconCalendar = ({ size }: P) => (<svg {...s(size)}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>);
export const IconReturn = ({ size }: P) => (<svg {...s(size)}><path d="M9 14 4 9l5-5" /><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" /></svg>);
export const IconChart = ({ size }: P) => (<svg {...s(size)}><path d="M3 3v18h18" /><path d="M7 16v-4M12 16V8M17 16v-7" /></svg>);

export const Badge = ({ size = 34 }: P) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <rect width="64" height="64" rx="14" fill="#BF092F" />
    <g transform="translate(0 -4)">
      <path d="M24 31.5V40M32 29V40M40 31.5V40" stroke="#E58C9D" strokeWidth="2.6" />
      <path d="M13 40 Q32 10 51 40" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M9 42.5H49" stroke="#F9DFE4" strokeWidth="5" strokeLinecap="round" />
      <circle cx="52" cy="42.5" r="4.6" fill="#FFFFFF" />
    </g>
  </svg>
);
