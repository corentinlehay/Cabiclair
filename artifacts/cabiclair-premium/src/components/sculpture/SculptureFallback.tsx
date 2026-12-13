import { useId } from 'react';

/** Repli statique SVG assorti à la sculpture « L’Équilibre » (trois galets + anneau architectural argile). */
export default function SculptureFallback() {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 400 400"
      className="relative z-10 h-full w-full"
      role="img"
      aria-label="Trois galets de céramique en équilibre, charbon, ivoire et argile, entourés d'un fin anneau."
    >
      <defs>
        <linearGradient id={`${id}-base`} x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#514845" />
          <stop offset=".52" stopColor="#36302F" />
          <stop offset="1" stopColor="#211D1D" />
        </linearGradient>
        <linearGradient id={`${id}-ivory`} x1="0" y1="0" x2=".9" y2="1">
          <stop offset="0" stopColor="#F3ECE4" />
          <stop offset=".58" stopColor="#E4D9CE" />
          <stop offset="1" stopColor="#B9A99D" />
        </linearGradient>
        <linearGradient id={`${id}-clay`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D8A99A" />
          <stop offset=".55" stopColor="#C69283" />
          <stop offset="1" stopColor="#9B665A" />
        </linearGradient>
        <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E5C0B3" stopOpacity=".75" />
          <stop offset=".55" stopColor="#C69283" stopOpacity=".55" />
          <stop offset="1" stopColor="#7C5248" stopOpacity=".3" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-40%" y="-40%" width="180%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      {/* Ombre de contact au sol */}
      <ellipse cx="202" cy="336" rx="108" ry="17" fill="#100D0D" opacity=".7" filter={`url(#${id}-shadow)`} />

      {/* Moitié arrière de l'anneau architectural */}
      <path
        d="M66 226 C74 176, 146 146, 224 152 C294 157, 336 184, 334 218"
        fill="none"
        stroke={`url(#${id}-ring)`}
        strokeWidth="1.8"
        opacity=".55"
      />

      {/* Base charbon */}
      <path
        d="M92 296c7-28 42-48 94-50 48-2 100 10 116 34 16 26-14 50-64 57-53 8-120-1-141-19-8-6-9-14-5-22Z"
        fill={`url(#${id}-base)`}
      />
      <path
        d="M106 288c16-20 55-30 94-29 41 1 75 8 92 24-22 17-65 27-109 25-35-1-63-8-77-20Z"
        fill="#514744"
        opacity=".54"
      />

      {/* Corps ivoire */}
      <path
        d="M144 226c-3-37 19-78 52-89 32-11 70 9 82 41 9 24 1 54-17 77-14 19-35 29-60 28-33-1-55-19-57-57Z"
        fill={`url(#${id}-ivory)`}
      />
      <path
        d="M155 191c8-23 27-42 49-46 19-4 38 3 50 17-17-8-39-7-55 2-18 10-29 27-34 47-5 20 0 41 12 59-19-12-30-38-22-79Z"
        fill="#F3ECE4"
        opacity=".48"
      />

      {/* Galet argile */}
      <path
        d="M197 110c1-22 18-43 40-46 20-3 39 11 41 32 2 21-11 43-32 48-23 7-50-9-49-34Z"
        fill={`url(#${id}-clay)`}
      />
      <path
        d="M207 96c7-13 18-21 31-22 10 0 20 6 26 15-10-5-20-4-30 1-10 6-16 14-19 27-4-7-6-14-8-21Z"
        fill="#F3ECE4"
        opacity=".24"
      />

      {/* Moitié avant de l'anneau architectural */}
      <path
        d="M334 218 C332 254, 260 278, 178 272 C108 267, 60 250, 66 226"
        fill="none"
        stroke={`url(#${id}-ring)`}
        strokeWidth="2.1"
        opacity=".85"
      />
    </svg>
  );
}
