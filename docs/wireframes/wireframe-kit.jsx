// wireframe-kit.jsx — low-fi sketchy primitives for Shopify redesign wireframes.
// B&W with one accent. Handwritten/marker feel via Caveat + Kalam fonts
// (loaded in the HTML head). Uses rough, slightly-wobbly borders.

const WF = {
  ink: '#1a1a1a',
  ink2: '#3a3a3a',
  ink3: '#6a6a6a',
  ink4: '#9a9a9a',
  paper: '#fafaf7',
  paper2: '#f2f1ec',
  accent: '#d94a27',        // single accent — marker red-orange
  accentSoft: '#fde4dc',
  hand: '"Kalam", "Caveat", "Segoe Print", cursive',
  handBold: '"Caveat", "Kalam", cursive',
  mono: '"JetBrains Mono", "IBM Plex Mono", ui-monospace, monospace',
};

// One-time CSS for the wireframe kit. Classes prefixed wf- to avoid collisions.
if (typeof document !== 'undefined' && !document.getElementById('wf-styles')) {
  const s = document.createElement('style');
  s.id = 'wf-styles';
  s.textContent = `
  .wf-page{font-family:${WF.hand};color:${WF.ink};background:${WF.paper};
    width:100%;height:100%;overflow:hidden;position:relative;}
  .wf-scroll{width:100%;height:100%;overflow:hidden;position:relative;}
  /* All borders are hand-drawn via SVG or use these slightly-skewed styles */
  .wf-box{border:1.5px solid ${WF.ink};background:${WF.paper};position:relative;}
  .wf-box-dash{border:1.5px dashed ${WF.ink3};background:transparent;position:relative;}
  .wf-box-soft{border:1.2px solid ${WF.ink3};background:${WF.paper};position:relative;}
  .wf-ink{color:${WF.ink};}
  .wf-muted{color:${WF.ink3};}
  .wf-faint{color:${WF.ink4};}
  .wf-acc{color:${WF.accent};}
  .wf-u{text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:3px;text-decoration-style:wavy;}
  .wf-strike{text-decoration:line-through;text-decoration-thickness:1.5px;}
  .wf-hand{font-family:${WF.hand};}
  .wf-handb{font-family:${WF.handBold};font-weight:700;}
  .wf-mono{font-family:${WF.mono};font-size:10px;letter-spacing:.02em;color:${WF.ink3};text-transform:uppercase;}
  /* Image/placeholder boxes with the classic X through them */
  .wf-img{position:relative;background:${WF.paper2};border:1.5px solid ${WF.ink};overflow:hidden;}
  .wf-img::before,.wf-img::after{content:"";position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none;}
  .wf-img::before{background:linear-gradient(to bottom right, transparent calc(50% - .8px), ${WF.ink3} calc(50% - .8px), ${WF.ink3} calc(50% + .8px), transparent calc(50% + .8px));}
  .wf-img::after{background:linear-gradient(to top right, transparent calc(50% - .8px), ${WF.ink3} calc(50% - .8px), ${WF.ink3} calc(50% + .8px), transparent calc(50% + .8px));}
  .wf-img > *{position:relative;z-index:1;}
  .wf-img-clean{position:relative;background:${WF.paper2};border:1.5px solid ${WF.ink};overflow:hidden;}
  .wf-btn{display:inline-flex;align-items:center;justify-content:center;padding:7px 14px;border:1.5px solid ${WF.ink};background:${WF.paper};font-family:${WF.hand};font-size:14px;}
  .wf-btn-solid{background:${WF.ink};color:${WF.paper};}
  .wf-btn-acc{background:${WF.accent};color:#fff;border-color:${WF.accent};}
  .wf-pill{display:inline-flex;align-items:center;padding:3px 10px;border:1.2px solid ${WF.ink3};border-radius:999px;font-size:11px;color:${WF.ink2};background:${WF.paper};}
  .wf-pill-acc{border-color:${WF.accent};color:${WF.accent};background:${WF.accentSoft};}
  .wf-line{height:1.5px;background:${WF.ink};}
  .wf-line-soft{height:1px;background:${WF.ink4};}
  .wf-dots{background-image:radial-gradient(${WF.ink4} 1px, transparent 1px);background-size:6px 6px;}
  .wf-hatch{background-image:repeating-linear-gradient(135deg,${WF.ink3} 0 1px,transparent 1px 6px);}
  .wf-caption{font-family:${WF.mono};font-size:9px;text-transform:uppercase;letter-spacing:.08em;color:${WF.ink3};}
  .wf-note{font-family:${WF.hand};color:${WF.accent};font-size:13px;}
  .wf-arrow{font-family:${WF.hand};color:${WF.accent};font-size:16px;}
  /* simulated scrollbar notch */
  .wf-scrollbar{position:absolute;right:2px;top:8px;bottom:8px;width:3px;background:rgba(0,0,0,.06);border-radius:2px;}
  .wf-scrollbar > div{position:absolute;left:0;right:0;background:${WF.ink3};border-radius:2px;}
  /* Header chrome line (browser faux) */
  .wf-urlbar{display:flex;align-items:center;gap:6px;padding:6px 10px;background:#eaeae4;border-bottom:1px solid ${WF.ink4};font-family:${WF.mono};font-size:10px;color:${WF.ink3};}
  .wf-dot-r{width:9px;height:9px;border-radius:50%;border:1.2px solid ${WF.ink2};}
  `;
  document.head.appendChild(s);
}

// ───────── Helpers ─────────
const Box = ({ style = {}, className = '', children, ...rest }) => (
  <div className={`wf-box ${className}`} style={style} {...rest}>{children}</div>
);
const Img = ({ label, h = 140, w = '100%', style = {}, clean = false, children, ...rest }) => (
  <div className={clean ? 'wf-img-clean' : 'wf-img'} style={{ width: w, height: h, ...style }} {...rest}>
    {label && <div style={{ position: 'absolute', left: 6, bottom: 4, fontFamily: WF.mono, fontSize: 9, letterSpacing: '.08em', textTransform: 'uppercase', color: WF.ink3, zIndex: 2 }}>{label}</div>}
    {children}
  </div>
);
// A text placeholder - a few lines of scribbled horizontal strokes
const Scribble = ({ lines = 3, width = '100%', gap = 6, color = WF.ink3, thickness = 1.2, style = {} }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap, width, ...style }}>
    {Array.from({ length: lines }).map((_, i) => (
      <div key={i} style={{ height: thickness, width: i === lines - 1 ? '60%' : '100%', background: color, borderRadius: 1 }} />
    ))}
  </div>
);
const Pill = ({ children, acc = false, style = {} }) => (
  <span className={acc ? 'wf-pill wf-pill-acc' : 'wf-pill'} style={style}>{children}</span>
);
const Btn = ({ children, variant = 'outline', style = {}, onClick }) => {
  const cls = variant === 'solid' ? 'wf-btn wf-btn-solid' : variant === 'acc' ? 'wf-btn wf-btn-acc' : 'wf-btn';
  return <span className={cls} style={style} onClick={onClick}>{children}</span>;
};
// Handwritten "note" arrow + text pointing at something
const Annot = ({ children, top, left, right, bottom, rotate = -4, width = 140, arrow = 'none', style = {} }) => (
  <div style={{ position: 'absolute', top, left, right, bottom, width, transform: `rotate(${rotate}deg)`, zIndex: 3,
    fontFamily: WF.hand, color: WF.accent, fontSize: 13, lineHeight: 1.2, ...style }}>
    {arrow === 'tl' && <span style={{ position: 'absolute', top: -18, left: -14, fontSize: 22 }}>↙</span>}
    {arrow === 'tr' && <span style={{ position: 'absolute', top: -18, right: -14, fontSize: 22 }}>↘</span>}
    {arrow === 'bl' && <span style={{ position: 'absolute', bottom: -18, left: -14, fontSize: 22 }}>↖</span>}
    {arrow === 'br' && <span style={{ position: 'absolute', bottom: -18, right: -14, fontSize: 22 }}>↗</span>}
    {arrow === 'l' && <span style={{ position: 'absolute', top: '50%', left: -20, transform: 'translateY(-50%)', fontSize: 22 }}>→</span>}
    {arrow === 'r' && <span style={{ position: 'absolute', top: '50%', right: -20, transform: 'translateY(-50%)', fontSize: 22 }}>←</span>}
    {children}
  </div>
);

// Browser chrome (very light — we're already inside a frame in the design canvas)
const BrowserBar = ({ url = 'acme-goods.shop' }) => (
  <div className="wf-urlbar">
    <div className="wf-dot-r" style={{ borderColor: '#c96442', background: '#f4a592' }} />
    <div className="wf-dot-r" style={{ borderColor: '#b89c1a', background: '#f4dd92' }} />
    <div className="wf-dot-r" style={{ borderColor: '#3e8b3e', background: '#a6dda6' }} />
    <div style={{ flex: 1, background: WF.paper, border: '1px solid ' + WF.ink4, padding: '3px 8px', marginLeft: 8, borderRadius: 3 }}>{url}</div>
    <span>⟳</span>
  </div>
);

// Store header navs — three variants so different wireframes can share the pattern
const Nav = ({ variant = 'classic', cartCount = 2, storeName = 'ACME / GOODS' }) => {
  if (variant === 'classic') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', padding: '14px 24px', borderBottom: '1.5px solid ' + WF.ink, background: WF.paper, gap: 32 }}>
        <div className="wf-handb" style={{ fontSize: 20, letterSpacing: '.04em' }}>{storeName}</div>
        <div style={{ display: 'flex', gap: 20, fontSize: 13 }}>
          <span>Shop</span><span>Collections</span><span>Journal</span><span>About</span>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', gap: 14, fontSize: 13 }}>
          <span>Search</span><span>Account</span><span>Cart ({cartCount})</span>
        </div>
      </div>
    );
  }
  if (variant === 'centered') {
    return (
      <div style={{ padding: '16px 24px 10px', borderBottom: '1.5px solid ' + WF.ink, background: WF.paper, position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 8 }}>
          <span className="wf-mono">free shipping over $75</span>
          <span className="wf-mono">acct · cart ({cartCount})</span>
        </div>
        <div className="wf-handb" style={{ fontSize: 26, textAlign: 'center', letterSpacing: '.06em' }}>{storeName}</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 22, fontSize: 13, marginTop: 6 }}>
          <span>Shop All</span><span>New</span><span>Journal</span><span>About</span><span>Search</span>
        </div>
      </div>
    );
  }
  if (variant === 'sidebar') {
    return (
      <div style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', borderBottom: '1.5px solid ' + WF.ink3, background: WF.paper, gap: 14 }}>
        <div style={{ width: 22, height: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ height: 1.5, background: WF.ink }} /><div style={{ height: 1.5, background: WF.ink }} /><div style={{ height: 1.5, background: WF.ink, width: '70%' }} />
        </div>
        <div className="wf-handb" style={{ fontSize: 18 }}>{storeName}</div>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 12 }} className="wf-mono">◎ search</span>
        <span style={{ fontSize: 12 }} className="wf-mono">↳ bag · {cartCount}</span>
      </div>
    );
  }
};

Object.assign(window, { WF, Box, Img, Scribble, Pill, Btn, Annot, BrowserBar, Nav });
