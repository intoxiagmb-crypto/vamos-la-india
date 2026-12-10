"use client";

interface VamosLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function VamosLogo({
  variant = "dark",
  className = "h-12 w-auto",
}: VamosLogoProps) {
  const textColor = variant === "light" ? "#FFFFFF" : "#18181B";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 520 220"
      fill="none"
      className={className}
      role="img"
      aria-label="Vamos a La India"
    >
      <defs>
        <linearGradient id="vLotusMain" x1="260" y1="12" x2="260" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D90368" />
          <stop offset="55%" stopColor="#F72585" />
          <stop offset="100%" stopColor="#9E0B4F" />
        </linearGradient>
        <linearGradient id="vLotusInner" x1="260" y1="44" x2="260" y2="122" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF85C0" />
          <stop offset="100%" stopColor="#E60073" />
        </linearGradient>
        <linearGradient id="vWingL" x1="40" y1="108" x2="220" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C0A2E" />
          <stop offset="60%" stopColor="#D90368" />
          <stop offset="100%" stopColor="#A1006B" />
        </linearGradient>
        <linearGradient id="vWingR" x1="480" y1="108" x2="300" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C0A2E" />
          <stop offset="60%" stopColor="#D90368" />
          <stop offset="100%" stopColor="#A1006B" />
        </linearGradient>
        <linearGradient id="vSwooshRed" x1="130" y1="196" x2="380" y2="196" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E11D48" />
          <stop offset="70%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </linearGradient>
        <linearGradient id="vSwooshGreen" x1="170" y1="204" x2="385" y2="204" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16A34A" />
          <stop offset="75%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#14532D" />
        </linearGradient>
      </defs>

      <path d="M260 120 C215 112 172 86 158 46 C188 52 222 76 246 112 Z" fill="url(#vLotusMain)" stroke="#8A063E" strokeWidth="1.5" />
      <path d="M260 120 C305 112 348 86 362 46 C332 52 298 76 274 112 Z" fill="url(#vLotusMain)" stroke="#8A063E" strokeWidth="1.5" />

      <path d="M260 120 C222 106 196 72 192 28 C218 42 242 74 254 114 Z" fill="url(#vLotusMain)" stroke="#8A063E" strokeWidth="1.5" />
      <path d="M260 120 C298 106 324 72 328 28 C302 42 278 74 266 114 Z" fill="url(#vLotusMain)" stroke="#8A063E" strokeWidth="1.5" />

      <path d="M260 120 C236 96 226 56 232 22 C248 44 256 76 260 116 Z" fill="url(#vLotusMain)" stroke="#8A063E" strokeWidth="1.5" />
      <path d="M260 120 C284 96 294 56 288 22 C272 44 264 76 260 116 Z" fill="url(#vLotusMain)" stroke="#8A063E" strokeWidth="1.5" />

      <path d="M260 10 C286 48 288 92 260 122 C232 92 234 48 260 10 Z" fill="url(#vLotusMain)" stroke="#8A063E" strokeWidth="1.8" />
      <path d="M260 44 C276 68 276 98 260 118 C244 98 244 68 260 44 Z" fill="url(#vLotusInner)" stroke="#FFD1E8" strokeWidth="1.2" />
      <path d="M260 58 C269 74 269 96 260 112 C251 96 251 74 260 58 Z" fill="#FF9ED2" opacity="0.75" />

      <path d="M254 118 C220 116 175 102 146 76 C164 102 198 118 246 122 Z" fill="url(#vWingL)" />
      <path d="M266 118 C300 116 345 102 374 76 C356 102 322 118 274 122 Z" fill="url(#vWingR)" />

      <path d="M242 120 C175 122 108 102 48 112 C104 92 172 108 238 116 Z" fill="url(#vWingL)" />
      <path d="M278 120 C345 122 412 102 472 112 C416 92 348 108 282 116 Z" fill="url(#vWingR)" />

      <path d="M180 118 C162 130 144 124 148 112 C152 104 164 106 162 114" stroke="#9D174D" strokeWidth="2" strokeLinecap="round" />
      <path d="M340 118 C358 130 376 124 372 112 C368 104 356 106 358 114" stroke="#9D174D" strokeWidth="2" strokeLinecap="round" />
      <path d="M220 124 C205 138 188 136 190 126" stroke="#A21CAF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M300 124 C315 138 332 136 330 126" stroke="#A21CAF" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="260" cy="130" r="3" fill="#D90368" />
      <circle cx="242" cy="128" r="2" fill="#A21CAF" />
      <circle cx="278" cy="128" r="2" fill="#A21CAF" />

      <text
        x="260"
        y="174"
        textAnchor="middle"
        fontFamily="Georgia, 'Playfair Display', serif"
        fontSize="46"
        fontWeight="500"
        letterSpacing="0.5"
        fill={textColor}
      >
        vamos a la india
      </text>

      <path d="M134 204 C205 178 308 178 380 198 C306 186 212 186 134 204 Z" fill="url(#vSwooshRed)" />
      <path d="M168 212 C232 188 320 188 386 204 C318 194 236 196 168 212 Z" fill="url(#vSwooshGreen)" />
    </svg>
  );
}
