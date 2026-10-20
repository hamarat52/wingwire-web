// WingWire uygulama ikonu — hamaratlabs-web/src/AppIcon.jsx'teki `WingWire` kaydının birebir SVG'si
// (aynı squircle, filtreler, gradyanlar ve glyph). Yalnız bu ikon için sadeleştirildi.
// public/favicon.svg aynı bileşenden üretilir: `npm run icons` (scripts/render-favicon.mjs).

// Apple "continuous corner" köşe sabitleri (AppIcon.jsx ile aynı).
const CORNER_EXTENT = 1.52866483;
const CORNER = [
  ['C', [1.08849323, 0], [0.86840689, 0], [0.66993427, 0.065496]],
  ['L', [0.63149399, 0.074911]],
  ['C', [0.37282392, 0.16905899], [0.16906013, 0.37282401], [0.07491176, 0.63149399]],
  ['C', [0, 0.86840701], [0, 1.08849299], [0, CORNER_EXTENT]]
];

// w x h alanında, r köşe yarıçaplı Apple squircle path'i üretir.
function squirclePath(w, h, r) {
  const k = Math.min(r, Math.min(w, h) / 2 / CORNER_EXTENT);
  const n = v => +v.toFixed(3);
  const corners = [
    (u, v) => [w - u * k, v * k], // sağ-üst
    (u, v) => [w - v * k, h - u * k], // sağ-alt
    (u, v) => [u * k, h - v * k], // sol-alt
    (u, v) => [v * k, u * k] // sol-üst
  ];
  let d = `M${n(CORNER_EXTENT * k)} 0`;
  for (const at of corners) {
    d += `L${at(CORNER_EXTENT, 0).map(n).join(' ')}`;
    for (const [cmd, ...pts] of CORNER) d += cmd + pts.map(p => at(...p).map(n).join(' ')).join(' ');
  }
  return `${d}Z`;
}

const SQUIRCLE = squirclePath(100, 100, 26.1);

const INK = '#101317';
const IVORY = '#fffdf8';

// İki hex rengi t oranında karıştırır (0 = a, 1 = b).
const mix = (a, b, t) => {
  const pa = a.match(/\w\w/g).map(h => parseInt(h, 16));
  const pb = b.match(/\w\w/g).map(h => parseInt(h, 16));
  return `#${pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, '0')).join('')}`;
};

// AppIcon.jsx → ICONS.WingWire
const C1 = '#5ad2ff';
const C2 = '#1f5cff';
const DEEP = mix(C2, INK, 0.3);

// id: aynı sayfada birden çok kopya olursa filtre/gradyan kimlikleri çakışmasın diye.
export default function WingWireIcon({ size = 88, id = 'wingwire', className = 'appicon', label = 'WingWire ikonu' }) {
  const u = k => `url(#${k}-${id})`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role="img"
      aria-label={label}
      style={{ '--icon-shadow': `${C2}55` }}
    >
      <defs>
        <clipPath id={`sq-${id}`}>
          <path d={SQUIRCLE} />
        </clipPath>
        <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor={mix(C1, IVORY, 0.1)} />
          <stop offset="0.66" stopColor={C2} />
          <stop offset="1" stopColor={DEEP} />
        </linearGradient>
        <radialGradient id={`halo-${id}`} cx="0.5" cy="0.48" r="0.42">
          <stop offset="0" stopColor={IVORY} stopOpacity="0.34" />
          <stop offset="1" stopColor={IVORY} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`sheen-${id}`} cx="0.4" cy="0" r="0.75">
          <stop offset="0" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`rim-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id={`body-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="46">
          <stop offset="0" stopColor={IVORY} stopOpacity="0.98" />
          <stop offset="1" stopColor={mix(IVORY, C1, 0.42)} stopOpacity="0.9" />
        </linearGradient>
        <filter id={`grain-${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.2 0 0 0 -0.08" />
        </filter>
        <filter
          id={`glass-${id}`}
          filterUnits="userSpaceOnUse"
          x="-10"
          y="-10"
          width="68"
          height="72"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.7" result="b" />
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="sb" />
          <feOffset in="sb" dy="3" result="so" />
          <feFlood floodColor={DEEP} floodOpacity="0.55" />
          <feComposite in2="so" operator="in" result="shadow" />
          <feSpecularLighting
            in="b"
            surfaceScale="3.6"
            specularConstant="1.3"
            specularExponent="18"
            lightingColor="#fff"
            result="sp"
          >
            <feDistantLight azimuth="240" elevation="38" />
          </feSpecularLighting>
          <feComposite in="sp" in2="SourceAlpha" operator="in" result="spec" />
          <feOffset in="b" dy="-1.9" result="bu" />
          <feComposite in="SourceAlpha" in2="bu" operator="out" result="bottomEdge" />
          <feFlood floodColor={C2} floodOpacity="0.6" />
          <feComposite in2="bottomEdge" operator="in" result="bottomShade" />
          <feOffset in="b" dy="1.3" result="bd" />
          <feComposite in="SourceAlpha" in2="bd" operator="out" result="topEdge" />
          <feFlood floodColor="#fff" floodOpacity="0.95" />
          <feComposite in2="topEdge" operator="in" result="topLight" />
          <feMerge>
            <feMergeNode in="shadow" />
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="bottomShade" />
            <feMergeNode in="topLight" />
            <feMergeNode in="spec" />
          </feMerge>
        </filter>
      </defs>

      <g clipPath={u('sq')}>
        <rect width="100" height="100" fill={u('bg')} />
        <rect width="100" height="100" fill={u('halo')} />
        <rect width="100" height="100" filter={u('grain')} />
        <ellipse cx="44" cy="-4" rx="80" ry="44" fill={u('sheen')} />
        <path d={SQUIRCLE} fill="none" stroke={u('rim')} strokeWidth="2.2" />
      </g>

      <g transform="translate(20 18) scale(1.25)">
        <g filter={u('glass')} fill={u('body')} color={IVORY} stroke="none">
          <path
            d="M7 40C11 35 15 34 19 36"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.7"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="0.1 4.6"
          />
          <path d="M43 6 5 20.5 20 25 26 43Z" stroke="currentColor" strokeWidth="3.6" strokeLinejoin="round" />
          <path
            d="M43 6 20 25 26 43Z"
            fill={C2}
            fillOpacity="0.22"
            stroke={C2}
            strokeOpacity="0.22"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}
