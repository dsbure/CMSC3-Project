import React from 'react';

/* The lanyard: white strap + green strap, black buckle, metal clasp. */
const Lanyard: React.FC = () => (
  <svg className="id-lanyard" viewBox="0 0 300 192" aria-hidden="true">
    <defs>
      <linearGradient id="lanGreen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#b7f26a" />
        <stop offset="0.55" stopColor="#8fe04a" />
        <stop offset="1" stopColor="#e9fbd4" />
      </linearGradient>
      <linearGradient id="lanMetal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6f7f9" />
        <stop offset="0.5" stopColor="#b5b9c2" />
        <stop offset="1" stopColor="#8a8e98" />
      </linearGradient>
      <path id="lanL1" d="M44.8 8.5 L151.3 117.1" />
      <path id="lanR1" d="M161.9 102.1 L265.7 -3.6" />
    </defs>
    <g style={{ filter: 'drop-shadow(0 2px 3px rgba(60,30,10,0.3))' }}>
      <polygon points="12,0 72,0 167,110 133,110" fill="#ffffff" />
      <polygon points="228,0 288,0 167,110 133,110" fill="url(#lanGreen)" />
      {/* thin stripe on the white band */}
      <path d="M18 0 L139 109" stroke="#8fe04a" strokeWidth="1.6" opacity="0.8" fill="none" />
    </g>
    <text fontFamily="Fira Sans, sans-serif" fontSize="6.3" fontWeight="500" fill="#1f6fb2" letterSpacing="0.3">
      <textPath href="#lanL1">
        bachelor of science in <tspan fontSize="13" fontWeight="800" letterSpacing="0.6">BIOLOGY</tspan>
      </textPath>
    </text>
    <text fontFamily="Fira Sans, sans-serif" fontSize="11.5" fontWeight="800" fontStyle="italic" fill="#5fd13a" stroke="#ffffff" strokeWidth="0.6" paintOrder="stroke">
      <textPath href="#lanR1">NPU - Southern Mindanao</textPath>
    </text>
    {/* black breakaway buckle */}
    <g>
      <path d="M126 104 H174 L170 138 H130 Z" fill="#17120f" />
      <path d="M134 111 H166" stroke="#6b625c" strokeWidth="2" strokeLinecap="round" />
      <rect x="132" y="136" width="36" height="14" rx="3" fill="#17120f" />
      <rect x="140" y="140" width="20" height="4" rx="2" fill="#3a322c" />
    </g>
    {/* swivel + lobster clasp */}
    <g>
      <circle cx="150" cy="154" r="5" fill="none" stroke="url(#lanMetal)" strokeWidth="2.6" />
      <path d="M150 159 V166" stroke="url(#lanMetal)" strokeWidth="3" strokeLinecap="round" />
      <path d="M150 160 C141 160 139 168 139 175 V181 C139 187 144 190 150 190 C156 190 161 187 161 181 V172" fill="none" stroke="url(#lanMetal)" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M161 172 C161 165 157 161 152 160" fill="none" stroke="#9a9ea8" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>
);

export default Lanyard;
