// The Searchlight emblem: a brass searchlight throwing its beam, used in the directions panel and
// on the set. (Named tankEmblem so the shared game code from The Tank keeps working unchanged.)
export const tankEmblem = () => `<svg viewBox="0 0 300 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs><linearGradient id="beam" x1="0" x2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".95"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient></defs>
  <path d="M104 92 L296 18 L296 150 Z" fill="url(#beam)"/>
  <path d="M60 170 L74 120 L102 120 L116 170 Z" fill="#6b4a24" stroke="#1a1410" stroke-width="5" stroke-linejoin="round"/>
  <rect x="34" y="62" width="82" height="66" rx="12" fill="#b8873a" stroke="#1a1410" stroke-width="6" transform="rotate(-14 75 95)"/>
  <circle cx="110" cy="86" r="26" fill="#fff6d6" stroke="#1a1410" stroke-width="6"/>
  <circle cx="110" cy="86" r="12" fill="#fffbe8"/>
  <text x="150" y="208" text-anchor="middle" font-family="'Playfair Display', Georgia, serif" font-weight="900" font-size="30" textLength="280" lengthAdjust="spacingAndGlyphs" fill="#f3e6c4">THE SEARCHLIGHT</text>
</svg>`;
