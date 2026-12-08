// Fact and data exhibits for The Searchlight Fund, drawn as SVG cards (400 x 300) on newsprint,
// in ink, oxblood, brass and ink-blue. Exhibits marked "Flow" in docs/FLOW_PROMPTS.md use images
// in assets/img/ instead, and show a placeholder until those exist.
const K = { ink: '#1a1410', cream: '#f4ead2', paper: '#e9dcbc', ox: '#9a2f26', brass: '#b8873a', blue: '#3f5f7f', green: '#4f7a4a', muted: '#7a6a55' };
const SERIF = "'Playfair Display', Georgia, serif", SANS = "'Atkinson Hyperlegible', system-ui, sans-serif";
const svg = (body, bg = K.cream) => `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img">
  <rect x="4" y="4" width="392" height="292" rx="6" fill="${bg}" stroke="${K.ink}" stroke-width="5"/>${body}</svg>`;
const t = (x, y, s, txt, o = {}) => `<text x="${x}" y="${y}" font-family="${o.f || SANS}" font-size="${s}" font-weight="${o.w || 700}" fill="${o.c || K.ink}" text-anchor="${o.a || 'middle'}"${o.st ? ` font-style="${o.st}"` : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${txt}</text>`;
const head = (txt) => t(200, 44, 22, txt, { f: SERIF, w: 900, ls: 1 });
const big = (txt, sub, c = K.ox, sub2 = '') => svg(`${t(200, 152, 86, txt, { f: SERIF, c, w: 900 })}${t(200, 205, 22, sub)}${sub2 ? t(200, 236, 17, sub2, { c: K.muted }) : ''}`);
const bar = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="${K.ink}" stroke-width="2.5"/>`;

// small icons
const doc = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-26 -34 h36 l16 16 v52 h-52 Z" fill="#fff" stroke="${K.ink}" stroke-width="4"/><path d="M10 -34 v16 h16" fill="none" stroke="${K.ink}" stroke-width="4"/>${[ -8, 2, 12, 22].map((yy) => `<path d="M-16 ${yy} h32" stroke="${K.muted}" stroke-width="3"/>`).join('')}</g>`;
const camera = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-32" y="-22" width="64" height="44" rx="4" fill="${K.brass}" stroke="${K.ink}" stroke-width="4"/><circle cx="0" cy="0" r="14" fill="#fff6d6" stroke="${K.ink}" stroke-width="4"/><rect x="-14" y="-32" width="28" height="10" fill="${K.ink}"/></g>`;
const person = (x, y, c = K.blue, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" stroke="${K.ink}" stroke-width="3"><circle cx="0" cy="-22" r="11"/><path d="M-18 16 Q-18 -6 0 -6 Q18 -6 18 16 Z"/></g>`;
const dome = (x, y) => `<g transform="translate(${x} ${y})" fill="#fff" stroke="${K.ink}" stroke-width="4"><rect x="-70" y="10" width="140" height="30"/><path d="M-40 10 Q-40 -40 0 -46 Q40 -40 40 10 Z"/><rect x="-6" y="-62" width="12" height="16"/><path d="M-80 40 h160" stroke-width="6"/></g>`;

export default {
  b2: svg(`${head('IS IT TRUE?')}${doc(90, 150)}${camera(200, 150)}${person(310, 156)}
    ${t(90, 230, 18, 'Documents')}${t(200, 230, 18, 'Photographs')}${t(310, 230, 18, 'Named witnesses')}
    ${t(200, 268, 16, 'No proof? No story.', { c: K.ox, st: 'italic' })}`),
  b3: svg(`${head('DOES IT MATTER? IS THERE A FIX?')}${dome(200, 160)}
    ${t(200, 238, 18, 'Who is hurt, and how many?')}${t(200, 266, 18, 'What law or reform could this story win?', { c: K.ox })}`),
  ri2: svg(`${head('A LANDLORD\'S YEAR')}
    ${t(60, 116, 16, 'Savings bank', { a: 'start' })}${bar(170, 98, 4 * 9, 26, K.muted)}${t(220, 117, 16, 'about 4%', { a: 'start' })}
    ${t(60, 176, 16, 'Tenement', { a: 'start' })}${bar(170, 158, 15 * 9, 26, K.ox)}${bar(170 + 15 * 9, 158, 15 * 9, 26, '#c9766c')}${t(200, 210, 16, '15% to 30% a year', { a: 'start', c: K.ox })}
    ${t(200, 262, 17, '"Pay the rent or leave."', { st: 'italic' })}`),
  ri4: svg(`${head('TENEMENT HOUSE ACT, 1901')}
    <g stroke="${K.ink}" stroke-width="3.5">
      <rect x="40" y="70" width="140" height="150" fill="${K.paper}"/><path d="M110 70 v150 M40 145 h140" />
      <rect x="220" y="70" width="140" height="150" fill="#fff"/><path d="M290 70 v150 M220 145 h140"/>
      ${[[220, 90], [220, 165], [352, 90], [352, 165]].map(([x, y]) => `<rect x="${x - 4}" y="${y}" width="8" height="34" fill="#9fc3df"/>`).join('')}
      <rect x="296" y="152" width="22" height="22" fill="#fff"/><path d="M362 76 l18 0 l0 140 l-18 0" fill="none" stroke="${K.ox}"/>
    </g>
    ${t(110, 244, 16, 'Before: dark inner rooms')}${t(290, 244, 16, 'After: windows, toilet,')}${t(290, 264, 16, 'fire escape', { c: K.ox })}`),
  sp3: big('50¢', 'a day, for a 10-hour shift', K.ox, 'Boys of 10 and 12 in the coal breakers'),
  sp4: svg(`${head('EVERY STATE ITS OWN RULES')}
    ${[['Some states', 'age 14+', K.green], ['Others', 'age 12+', K.brass], ['Many', 'no real limit', K.ox]].map(([a, b, c], i) => {
      const x = 80 + i * 120;
      return `<rect x="${x - 52}" y="80" width="104" height="110" rx="6" fill="${c}" stroke="${K.ink}" stroke-width="3"/>${t(x, 124, 17, a, { c: '#fff' })}${t(x, 156, 17, b, { c: '#fff' })}`;
    }).join('')}
    ${t(200, 230, 17, 'Laws were weak and rarely enforced')}${t(200, 260, 16, 'Spargo: only Congress can close every door', { c: K.ox })}`),
  ta3: svg(`${head('WHO REFINED AMERICA\'S OIL?')}
    <circle cx="140" cy="165" r="90" fill="${K.ink}"/>
    <path d="M140 165 L140 75 A90 90 0 0 0 87 92 Z" fill="${K.paper}" stroke="${K.ink}" stroke-width="3"/>
    ${t(140, 190, 30, '~90%', { f: SERIF, c: '#fff', w: 900 })}
    ${t(300, 150, 18, 'Standard Oil')}${t(300, 172, 15, 'at its peak', { w: 400 })}
    ${t(300, 212, 15, 'Everyone else:', { c: K.muted })}${t(300, 232, 15, 'about 1 in 10', { c: K.muted })}`),
  we3: svg(`${head('CHARGED WITH THE "CRIME"?')}
    ${Array.from({ length: 30 }, (_, i) => person(52 + (i % 10) * 33, 110 + Math.floor(i / 10) * 50, i < 9 ? K.ox : K.muted, .8)).join('')}
    ${t(200, 268, 16, 'Fewer than 1 in 3 victims were even accused of it', { c: K.ox })}`),
  we4: svg(`${head('THE FIX: A FEDERAL LAW')}${dome(130, 160)}
    <g transform="translate(290 150)"><path d="M-46 -60 h92 v120 h-92 Z" fill="#fff" stroke="${K.ink}" stroke-width="4"/>${[-36, -20, -4, 12, 28].map((yy) => `<path d="M-32 ${yy} h64" stroke="${K.muted}" stroke-width="3"/>`).join('')}</g>
    ${t(200, 248, 17, 'Make lynching a federal crime')}${t(200, 272, 15, 'Congress would not pass one until 2022', { c: K.ox, w: 400, st: 'italic' })}`),
  st4: svg(`${head('THE PEOPLE V. THE BOODLERS')}
    <rect x="70" y="80" width="260" height="120" rx="4" fill="#fff" stroke="${K.ink}" stroke-width="4"/>
    ${t(200, 130, 34, 'CONVICTED', { f: SERIF, c: K.ox, w: 900, ls: 3 })}${t(200, 170, 16, 'St. Louis bribery trials, 1902–1903')}
    ${t(200, 240, 17, 'Prosecutor Joseph Folk')}${t(200, 266, 16, 'elected governor of Missouri, 1904', { c: K.blue })}`),
  ma3: svg(`<rect x="40" y="24" width="320" height="252" fill="#fff" stroke="${K.ink}" stroke-width="3"/>
    ${t(200, 54, 15, 'SUNDAY EXTRA', { ls: 3 })}<path d="M56 64 h288" stroke="${K.ink}" stroke-width="2"/>
    ${t(200, 118, 46, 'RED HAND', { f: SERIF, w: 900, c: K.ox })}${t(200, 166, 30, 'TO POISON', { f: SERIF, w: 900 })}${t(200, 204, 30, 'CITY WATER!', { f: SERIF, w: 900 })}
    ${t(200, 240, 13, 'Source: a man who cannot be named', { st: 'italic', w: 400, c: K.muted })}${t(200, 260, 13, 'Documents: none', { st: 'italic', w: 400, c: K.muted })}`),
  ma4: big('500,000', 'copies by Monday morning', K.ox, 'The goal: circulation. The reform: none named.'),
};
