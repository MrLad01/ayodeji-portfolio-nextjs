/* Animated line drawings for each project panel. Pure SVG, themed through currentColor. */

export function OlosArt() {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Two lanes racing toward a shared prize ring">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="30" y="130" width="340" height="56" />
        <rect x="30" y="214" width="340" height="56" />
        <line x1="322" y1="108" x2="322" y2="292" strokeDasharray="4 6" />
      </g>
      <circle className="pulse" cx="322" cy="200" r="22" fill="none" stroke="#f0501a" strokeWidth="2.5" />
      <circle r="11" fill="#f0501a" cy="158">
        <animate attributeName="cx" values="52;300;52" keyTimes="0;.5;1" dur="3.4s" repeatCount="indefinite" calcMode="spline" keySplines=".6 0 .3 1;.6 0 .3 1" />
      </circle>
      <circle r="11" fill="currentColor" cy="242">
        <animate attributeName="cx" values="52;300;52" keyTimes="0;.5;1" dur="4.3s" repeatCount="indefinite" calcMode="spline" keySplines=".6 0 .3 1;.6 0 .3 1" />
      </circle>
      <text x="30" y="96">1V1 · STAKE · WIN</text>
    </svg>
  );
}

export function SoSafeArt() {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Radar sweep over a shield">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="200" cy="200" r="50" />
        <circle cx="200" cy="200" r="100" />
        <circle cx="200" cy="200" r="150" />
        <line x1="30" y1="200" x2="370" y2="200" />
        <line x1="200" y1="30" x2="200" y2="370" />
      </g>
      <g className="sweep">
        <path d="M200 200 L200 50 A150 150 0 0 1 305 93 Z" fill="#f0501a" opacity=".28" />
        <line x1="200" y1="200" x2="200" y2="50" stroke="#f0501a" strokeWidth="2.5" />
      </g>
      <path d="M200 168 l26 10 v22 c0 18 -12 30 -26 38 c-14 -8 -26 -20 -26 -38 v-22 z" fill="currentColor" />
      <circle className="pulse" cx="266" cy="136" r="5" fill="#f0501a" />
      <circle className="pulse" cx="136" cy="270" r="5" fill="#f0501a" style={{ animationDelay: ".8s" }} />
      <circle className="pulse" cx="288" cy="250" r="5" fill="#f0501a" style={{ animationDelay: "1.5s" }} />
      <text x="30" y="396">STATE SECURITY AGENCY</text>
    </svg>
  );
}

export function ResortArt() {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Contour lines of a golf green with a flag">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <g className="drift"><ellipse cx="200" cy="205" rx="170" ry="120" transform="rotate(-18 200 205)" /></g>
        <g className="drift b"><ellipse cx="200" cy="205" rx="140" ry="96" transform="rotate(-8 200 205)" /></g>
        <g className="drift c"><ellipse cx="200" cy="205" rx="110" ry="74" transform="rotate(10 200 205)" /></g>
        <g className="drift b"><ellipse cx="200" cy="205" rx="80" ry="52" transform="rotate(-24 200 205)" /></g>
        <g className="drift"><ellipse cx="200" cy="205" rx="50" ry="30" transform="rotate(18 200 205)" /></g>
      </g>
      <circle cx="214" cy="198" r="6" fill="currentColor" />
      <line x1="214" y1="198" x2="214" y2="120" stroke="currentColor" strokeWidth="2" />
      <path d="M214 120 l40 14 l-40 14 z" fill="#f0501a" />
      <text x="30" y="396">RESERVE · GOLF · RADIO</text>
    </svg>
  );
}

export function AcademyArt() {
  const lane1 = "M110 92 H290 A108 108 0 0 1 290 308 H110 A108 108 0 0 1 110 92 Z";
  const lane3 = "M110 136 H290 A64 64 0 0 1 290 264 H110 A64 64 0 0 1 110 136 Z";
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Running track with two athletes circling">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M110 70 H290 A130 130 0 0 1 290 330 H110 A130 130 0 0 1 110 70 Z" />
        <path d={lane1} />
        <path d="M110 114 H290 A86 86 0 0 1 290 286 H110 A86 86 0 0 1 110 114 Z" />
        <path d={lane3} />
      </g>
      <line x1="200" y1="70" x2="200" y2="136" stroke="#f0501a" strokeWidth="3" />
      <circle r="9" fill="#f0501a"><animateMotion dur="4.2s" repeatCount="indefinite" path={lane1} /></circle>
      <circle r="9" fill="currentColor"><animateMotion dur="5.4s" repeatCount="indefinite" path={lane3} /></circle>
      <text x="30" y="396">AGES 3–15 · CAMPS · EVENTS</text>
    </svg>
  );
}

export function RepoArt() {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Stacked blocks sliding into place">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect className="stackbit" x="110" y="90" width="150" height="48" />
        <rect className="stackbit" x="90" y="150" width="150" height="48" />
        <rect className="stackbit" x="120" y="210" width="150" height="48" />
        <rect className="stackbit" x="100" y="270" width="150" height="48" />
      </g>
      <rect x="294" y="90" width="22" height="228" fill="#f0501a" />
      <text x="30" y="396">REPOSITORIES</text>
    </svg>
  );
}
