/* CITRINA — icons (inline Lucide-style SVG) + citrus-slice motif + shared bits.
   Exports to window for cross-file use under Babel. */

/* ---- ICON ---- */
const ICONS = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  arrowUR: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
  arrowR: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  truck: '<path d="M14 18V7a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h1"/><path d="M14 9h4l4 4v5a1 1 0 0 1-1 1h-1"/><circle cx="7.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/><path d="M9.5 18h6"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6"/>',
  gem: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="m12 22 4-13-3-6"/><path d="m12 22-4-13 3-6"/><path d="M2 9h20"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8"/><path d="M16.5 8a2.5 2.5 0 0 0 0-5C13 3 12 8 12 8"/>',
  package: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  insta: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6"/>',
  fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  tiktok: '<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 6 10-6"/>',
  menu: '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
  droplet: '<path d="M12 2.7S6 9 6 14a6 6 0 0 0 12 0c0-5-6-11.3-6-11.3Z"/>',
  recycle: '<path d="M7 19H4.8a2 2 0 0 1-1.7-3l1.5-2.5"/><path d="M11 4.5 12.6 2 14.2 4.6a2 2 0 0 1 0 2l-.4.7"/><path d="M16.9 8.5 18.9 12l2.8-1.4"/><path d="m7.4 12.2-2.2 1L4 9"/><path d="m13.5 19 1.5 2.6h3.7a2 2 0 0 0 1.7-3L19 16"/><path d="m9 19 3 .1"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9"/><path d="m8.1 8.1 11.9 11.9"/><path d="M14.5 12.5 20 18"/>',
  sparkle: '<path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="m6.3 6.3 2.4 2.4"/><path d="m15.3 15.3 2.4 2.4"/><path d="m17.7 6.3-2.4 2.4"/><path d="m8.7 15.3-2.4 2.4"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 4v4h4"/>',
};

function Icon({ name, className, style, fill = false, stroke = 1.75 }) {
  return (
    <svg
      className={'i' + (className ? ' ' + className : '')}
      style={style}
      viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: ICONS[name] || '' }}
    />
  );
}

/* ---- CITRUS SLICE ---- */
function CitrusSlice({ fruit = 'lemon', className, style }) {
  const f = (window.CITRINA && window.CITRINA.FRUITS[fruit]) || window.CITRINA.FRUITS.lemon;
  const seg = {
    background: [
      'repeating-conic-gradient(from 6deg, rgba(255,255,255,0.82) 0deg 1.3deg, rgba(255,255,255,0) 1.3deg 30deg)',
      `radial-gradient(circle at 50% 50%, ${f.flesh2} 0 22%, ${f.flesh} 22% 100%)`,
    ].join(','),
  };
  return (
    <div className={'slice' + (className ? ' ' + className : '')} style={style} aria-hidden="true">
      <div className="rind" style={{ background: f.rind }}></div>
      <div className="pith" style={{ background: f.pith }}></div>
      <div className="flesh" style={seg}></div>
      <div className="core" style={{ background: f.core, boxShadow: `0 0 0 2px ${f.pith}` }}></div>
      <div className="shine"></div>
    </div>
  );
}

/* ---- STARS ---- */
function Stars({ n = 5, className }) {
  return (
    <span className={'stars' + (className ? ' ' + className : '')} aria-label={n + ' out of 5'}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Icon key={i} name="star" fill={i < Math.round(n)} stroke={i < Math.round(n) ? 0 : 1.75}
          style={i < Math.round(n) ? {} : { color: 'var(--ink-4)' }} />
      ))}
    </span>
  );
}

/* ---- BRAND MARK (citrus chevron-leaf) ---- */
function BrandMark({ size = 34 }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill="var(--lead)" />
      <circle cx="20" cy="20" r="18" stroke="var(--leaf-deep)" strokeOpacity="0.12" strokeWidth="1.5" />
      <g stroke="var(--leaf-deep)" strokeWidth="1.6" strokeLinecap="round" opacity="0.85">
        <line x1="20" y1="6" x2="20" y2="34" />
        <line x1="20" y1="20" x2="6.5" y2="20" />
        <line x1="20" y1="20" x2="33.5" y2="20" />
        <line x1="20" y1="20" x2="10" y2="10" />
        <line x1="20" y1="20" x2="30" y2="10" />
        <line x1="20" y1="20" x2="10" y2="30" />
        <line x1="20" y1="20" x2="30" y2="30" />
      </g>
      <circle cx="20" cy="20" r="3.4" fill="var(--leaf-deep)" />
    </svg>
  );
}

function Brand({ onClick }) {
  return (
    <a className="brand" href="#" onClick={onClick} aria-label="nekadnesto.mk home">
      <BrandMark />
      <span className="word">nekadnesto<b>.mk</b></span>
    </a>
  );
}

Object.assign(window, { Icon, CitrusSlice, Stars, BrandMark, Brand });
