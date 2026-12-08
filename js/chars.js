// Stand-in characters drawn in SVG. They use the same states as the finished sprites
// (mouth closed / mid / open, eyes open / blink), so the stage animates them identically.
// Once the Google Flow art exists, drop PNGs into assets/sprites/<id>/ and list them in
// content/sprites.json; the stage uses those instead of these drawings.

const INK = '#1b1410';
const S = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
const s4 = `stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;

const CAST = {
  // Stand-ins until the Google Flow sprites arrive (see docs/FLOW_PROMPTS.md).
  briefing: {   // Cornelia Hale, publisher
    skin: '#efc3a0', coat: '#7a2621', shirt: '#f6efdf', hair: '#5b4a40',
    face: { rx: 84, ry: 104 },
    brows: `<path d="M150 206 Q168 198 186 204 M214 204 Q232 198 250 206" ${S} stroke-width="6"/>`,
    eyes: 'sly',
    mouthClosed: `<path d="M178 298 Q200 306 222 298" ${S}/>`,
    under: '',
    over: `<g fill="none" ${s4} stroke-width="3"><circle cx="168" cy="236" r="18"/><circle cx="232" cy="236" r="18"/><path d="M186 236 L214 236"/></g>`,
    hat: `<path d="M112 230 Q96 120 200 96 Q304 120 288 230 Q280 160 200 150 Q120 160 112 230 Z" fill="#5b4a40" ${S}/>
          <ellipse cx="200" cy="96" rx="70" ry="40" fill="#6d5a4e" ${S}/>`,
    neckwear: `<path d="M172 360 L200 420 L228 360" fill="#f6efdf" ${s4}/><circle cx="200" cy="380" r="9" fill="#d9a84e" ${s4}/>`,
    extra: '',
  },
  riis: {
    skin: '#e9b896', coat: '#5a3d26', shirt: '#f3efe4', hair: '#8a7a68',
    face: { rx: 96, ry: 108 },
    brows: `<path d="M146 206 L186 208 M214 208 L254 206" ${S} stroke-width="8"/>`,
    eyes: 'droopy',
    mouthClosed: `<path d="M178 306 L222 306" ${S}/>`,
    under: `<path d="M110 200 Q104 250 116 272 L124 214 Z M290 200 Q296 250 284 272 L276 214 Z" fill="#8a7a68" ${S}/>`,
    over: `<path d="M144 290 Q170 262 200 278 Q230 262 256 290 Q232 300 200 292 Q168 300 144 290 Z" fill="#8a6e52" ${S}/>
           <g fill="none" ${s4} stroke-width="3"><circle cx="168" cy="236" r="17"/><circle cx="232" cy="236" r="17"/><path d="M185 236 L215 236"/></g>`,
    hat: '',
    neckwear: `<path d="M180 366 L200 430 L220 366 Z" fill="#2a1d14" ${s4}/>`,
    extra: '',
  },
  spargo: {
    skin: '#ecbd98', coat: '#4a4a4f', shirt: '#efe9dc', hair: '#3a2a20',
    face: { rx: 84, ry: 106 },
    brows: `<path d="M150 206 Q168 196 188 206 M212 206 Q232 196 250 206" ${S} stroke-width="9"/>`,
    eyes: 'wide',
    mouthClosed: `<path d="M180 304 L220 304" ${S}/>`,
    under: '',
    over: `<path d="M156 290 Q178 270 200 282 Q222 270 244 290 Q222 296 200 290 Q178 296 156 290 Z" fill="#3a2a20" ${S}/>`,
    hat: `<path d="M116 210 Q104 120 200 112 Q296 120 284 210 Q270 150 200 146 Q130 150 116 210 Z" fill="#3a2a20" ${S}/>`,
    neckwear: `<path d="M190 366 L200 440 L210 366 Z" fill="#1a1410" ${s4}/>`,
    extra: '',
  },
  tarbell: {
    skin: '#f0c8a6', coat: '#1f2c46', shirt: '#f6efdf', hair: '#3b2a20',
    face: { rx: 80, ry: 112 },
    brows: `<path d="M150 204 Q168 196 188 204 M212 204 Q232 196 250 204" ${S} stroke-width="8"/>`,
    eyes: 'proud',
    mouthClosed: `<path d="M182 302 Q200 306 218 302" ${S}/>`,
    under: '',
    over: '',
    hat: `<path d="M120 236 Q100 120 200 108 Q300 120 280 236 Q272 150 204 140 L200 128 L196 140 Q128 150 120 236 Z" fill="#3b2a20" ${S}/>`,
    neckwear: `<path d="M174 350 L174 380 L226 380 L226 350" fill="#1f2c46" ${s4}/><ellipse cx="200" cy="384" rx="12" ry="15" fill="#e8d8c0" ${s4}/>`,
    extra: '',
  },
  wells: {
    skin: '#8a5a3c', coat: '#1a1410', shirt: '#f6efdf', hair: '#1f1612',
    face: { rx: 92, ry: 106 },
    brows: `<path d="M148 206 L186 204 M214 204 L252 206" ${S} stroke-width="9"/>`,
    eyes: 'proud',
    mouthClosed: `<path d="M180 302 L220 302" ${S}/>`,
    under: '',
    over: '',
    hat: `<path d="M110 230 Q92 110 200 92 Q308 110 290 230 Q280 156 200 146 Q120 156 110 230 Z" fill="#1f1612" ${S}/>
          <ellipse cx="200" cy="100" rx="78" ry="34" fill="#1f1612" ${S}/>`,
    neckwear: `<path d="M176 360 Q200 350 224 360 L214 420 Q200 432 186 420 Z" fill="#f6efdf" ${s4}/><ellipse cx="200" cy="372" rx="11" ry="13" fill="#d9a84e" ${s4}/>`,
    extra: '',
  },
  steffens: {
    skin: '#ecbe9c', coat: '#3a3a3e', shirt: '#f3efe4', hair: '#6a4a30',
    face: { rx: 82, ry: 108 },
    brows: `<path d="M150 208 Q168 198 186 206 M214 204 Q234 192 252 202" ${S} stroke-width="7"/>`,
    eyes: 'sly',
    mouthClosed: `<path d="M184 300 Q202 306 220 296" ${S}/>`,
    under: `<path d="M168 310 Q200 330 232 310 Q226 372 200 384 Q174 372 168 310 Z" fill="#6a4a30" ${S}/>`,
    over: `<path d="M160 290 Q180 274 200 284 Q220 274 240 290 Q220 294 200 290 Q180 294 160 290 Z" fill="#6a4a30" ${S}/>`,
    hat: `<path d="M118 210 Q108 120 200 112 Q292 120 282 210 Q270 180 250 176 L150 176 Q130 180 118 210 Z" fill="#6a4a30" ${S}/>`,
    neckwear: `<path d="M172 374 L200 388 L172 402 Z M228 374 L200 388 L228 402 Z" fill="#1a1410" ${s4}/>`,
    extra: '',
  },
  malloy: {
    skin: '#f1c39e', coat: '#8a6a44', shirt: '#f6efdf', hair: '#8a3f22',
    face: { rx: 88, ry: 104 },
    brows: `<path d="M148 200 Q166 186 188 198 M212 198 Q234 186 252 200" ${S} stroke-width="7"/>`,
    eyes: 'twinkle',
    mouthClosed: `<path d="M160 292 Q200 328 240 292" fill="#fff" ${S}/>`,
    under: '',
    over: `<path d="M150 284 Q176 268 200 280 Q224 268 250 284 Q232 280 200 286 Q168 280 150 284 Z" fill="#8a3f22" ${S}/>`,
    hat: `<g transform="rotate(-8 200 130)"><path d="M140 140 L146 90 L254 90 L260 140 Z" fill="#e9d38c" ${S}/>
          <path d="M142 124 L258 124" stroke="#2a1d14" stroke-width="12"/>
          <ellipse cx="200" cy="142" rx="124" ry="16" fill="#e9d38c" ${S}/></g>`,
    neckwear: `<path d="M172 372 L200 386 L172 400 Z M228 372 L200 386 L228 400 Z" fill="#9a2f26" ${s4}/>`,
    extra: `<circle cx="270" cy="420" r="14" fill="#c8323a" ${s4}/>`,
  },
};

function eyes(kind) {
  const open = {
    droopy: `<g><ellipse cx="168" cy="236" rx="14" ry="10" fill="#fff" ${s4}/><ellipse cx="232" cy="236" rx="14" ry="10" fill="#fff" ${s4}/>
      <circle cx="168" cy="239" r="5" fill="${INK}"/><circle cx="232" cy="239" r="5" fill="${INK}"/>
      <path d="M152 232 L184 232 M216 232 L248 232" ${s4}/></g>`,
    sly: `<g><ellipse cx="168" cy="236" rx="13" ry="9" fill="#fff" ${s4}/><ellipse cx="232" cy="236" rx="13" ry="9" fill="#fff" ${s4}/>
      <circle cx="175" cy="237" r="5" fill="${INK}"/><circle cx="239" cy="237" r="5" fill="${INK}"/></g>`,
    wide: `<g><ellipse cx="166" cy="232" rx="17" ry="20" fill="#fff" ${s4}/><ellipse cx="234" cy="232" rx="17" ry="20" fill="#fff" ${s4}/>
      <circle cx="168" cy="234" r="8" fill="${INK}"/><circle cx="232" cy="234" r="8" fill="${INK}"/>
      <circle cx="171" cy="230" r="2.5" fill="#fff"/><circle cx="235" cy="230" r="2.5" fill="#fff"/></g>`,
    proud: `<g><ellipse cx="166" cy="232" rx="15" ry="12" fill="#fff" ${s4}/><ellipse cx="234" cy="232" rx="15" ry="12" fill="#fff" ${s4}/>
      <circle cx="166" cy="229" r="6" fill="${INK}"/><circle cx="234" cy="229" r="6" fill="${INK}"/></g>`,
    twinkle: `<g><path d="M150 238 Q168 220 186 238" fill="none" ${S}/><path d="M214 238 Q232 220 250 238" fill="none" ${S}/>
      <path d="M144 246 L136 252 M256 246 L264 252" ${s4} stroke-width="3"/></g>`,
  }[kind];
  const shut = kind === 'twinkle'
    ? `<g><path d="M150 236 Q168 244 186 236" fill="none" ${S}/><path d="M214 236 Q232 244 250 236" fill="none" ${S}/></g>`
    : `<g><path d="M152 236 Q168 244 184 236" fill="none" ${S}/><path d="M216 236 Q232 244 248 236" fill="none" ${S}/></g>`;
  return { open, shut };
}

export function characterSVG(id) {
  const c = CAST[id];
  if (!c) return '<svg class="char" viewBox="0 0 400 520" aria-hidden="true"></svg>';
  const e = eyes(c.eyes);
  const mid = `<path d="M174 290 Q200 294 226 290 Q220 314 200 316 Q180 314 174 290 Z" fill="#4a1414" ${S}/>
               <path d="M186 306 Q200 298 214 306 Q206 314 200 314 Q192 314 186 306 Z" fill="#d9636b"/>`;
  const open = `<path d="M166 284 Q200 288 234 284 Q228 338 200 342 Q172 338 166 284 Z" fill="#4a1414" ${S}/>
                <path d="M172 290 Q200 294 228 290 L226 300 Q200 304 174 300 Z" fill="#fff"/>
                <path d="M180 326 Q200 312 220 326 Q210 338 200 338 Q190 338 180 326 Z" fill="#d9636b"/>`;
  return `<svg class="char" viewBox="0 0 400 520" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="bob">
      <path d="M40 520 C 48 420 110 372 200 366 C 290 372 352 420 360 520 Z" fill="${c.coat}" ${S}/>
      <path d="M160 366 L200 440 L240 366 Z" fill="${c.shirt}" ${s4}/>
      ${c.extra}
      ${c.neckwear}
      <g class="head">
        <path d="M174 330 L174 372 L226 372 L226 330 Z" fill="${c.skin}" ${S}/>
        <ellipse cx="${200 - c.face.rx + 2}" cy="248" rx="16" ry="24" fill="${c.skin}" ${S}/>
        <ellipse cx="${200 + c.face.rx - 2}" cy="248" rx="16" ry="24" fill="${c.skin}" ${S}/>
        <ellipse cx="200" cy="240" rx="${c.face.rx}" ry="${c.face.ry}" fill="${c.skin}" ${S}/>
        ${c.under}
        <g class="eyes-open">${e.open}</g><g class="eyes-shut">${e.shut}</g>
        ${c.brows}
        <path d="M200 240 Q192 268 186 272 Q200 282 214 272" fill="none" ${s4}/>
        <g class="m-closed">${c.mouthClosed}</g><g class="m-mid">${mid}</g><g class="m-open">${open}</g>
        ${c.over}
        ${c.hat}
      </g>
    </g>
  </svg>`;
}
