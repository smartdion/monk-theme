// monk-ia-wireframes.jsx — IA-focused wireframes for Monk Customs redesign.
// Round 2: flat nav + visual left rail (no mega-menu).
// Addresses P0 gaps: G01 (discipline segmentation), G02 (no-menu taxonomy via
// visual hub pages), G04 (fitment finder), G05 (competition hub).

// ───────── Shared: flat Monk nav (no dropdowns) ─────────
// Words are hard links. Hover does nothing. Destination pages do the browsing.
const MonkNav = ({ activeMenu = null, cartCount = 2 }) => (
  <div style={{ borderBottom: '1.5px solid ' + WF.ink, background: WF.paper }}>
    {/* utility bar */}
    <div style={{ padding: '5px 24px', display: 'flex', justifyContent: 'space-between', fontFamily: WF.mono, fontSize: 10, color: WF.ink3, borderBottom: '1px solid ' + WF.ink4, letterSpacing: '.06em', textTransform: 'uppercase' }}>
      <span>Made in EU · ships worldwide · 🌐 EU ▾</span>
      <span style={{ display: 'flex', gap: 14 }}>
        <span>Dealer</span><span>Sponsorship</span><span>Help</span><span>Monastery</span><span>Account</span><span>Bag · {cartCount}</span>
      </span>
    </div>
    {/* main bar — FLAT, no carets, no dropdowns */}
    <div style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 48 }}>
      <div className="wf-handb" style={{ fontSize: 20, letterSpacing: '.08em', lineHeight: 1, padding: '2px 0', whiteSpace: 'nowrap', flex: '0 0 auto', marginRight: 12 }}>MONK / CUSTOMS</div>
      <div style={{ display: 'flex', gap: 22, fontSize: 13 }}>
        {['Builds','Upgrades','Apparel','Competition','Journal'].map(t => (
          <span key={t}
            style={{ cursor: 'pointer', paddingBottom: 3,
              borderBottom: activeMenu === t ? '2px solid ' + WF.accent : '2px solid transparent',
              color: activeMenu === t ? WF.accent : WF.ink }}>{t}</span>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      <span className="wf-mono">◎ search</span>
    </div>
  </div>
);

// ───────── Shared: persistent visual left rail (on interior pages) ─────────
// Always-visible category browse, image-tile based. Replaces the mega-menu.
const LeftRail = ({ active = null }) => {
  const items = [
    { t: 'Builds',      s: 'complete' },
    { t: 'Upgrades',    s: 'parts' },
    { t: 'Apparel',     s: 'worn' },
    { t: 'Competition', s: 'NSL' },
    { t: 'Journal',     s: 'read' },
  ];
  return (
    <div style={{ width: 108, borderRight: '1.5px solid ' + WF.ink, background: WF.paper, padding: '10px 8px', flex: '0 0 auto' }}>
      <div className="wf-mono" style={{ fontSize: 9, color: WF.ink3, padding: '4px 6px 8px', letterSpacing: '.08em' }}>BROWSE</div>
      {items.map(x => {
        const on = active === x.t;
        return (
          <div key={x.t} style={{
            marginBottom: 8,
            border: '1.2px solid ' + (on ? WF.accent : WF.ink3),
            background: on ? WF.accentSoft : WF.paper,
            cursor: 'pointer',
          }}>
            <Img h={58} style={{ border: 'none' }} />
            <div style={{ padding: '5px 8px 6px' }}>
              <div className="wf-handb" style={{ fontSize: 12, color: on ? WF.accent : WF.ink, lineHeight: 1 }}>{x.t}</div>
              <div className="wf-mono" style={{ fontSize: 8, color: WF.ink3, marginTop: 2 }}>{x.s}</div>
            </div>
          </div>
        );
      })}
      <div style={{ marginTop: 8, padding: '8px 6px', borderTop: '1px solid ' + WF.ink4, fontSize: 10, color: WF.ink3, lineHeight: 1.4 }}>
        Always visible. One click to jump lanes — no menu, no digging.
      </div>
    </div>
  );
};

// ───────── Screen 1: Home with new IA (G01) ─────────
// Home has NO left rail — full-bleed marketing. Interior pages get the rail.
const IA_Home = () => (
  <div className="wf-page" style={{ display: 'flex', flexDirection: 'column' }}>
    <BrowserBar url="monkcustoms.com" />
    <MonkNav />
    <div className="wf-scroll" style={{ flex: 1, padding: 0, position: 'relative' }}>
      {/* Hero */}
      <Img h={260} clean style={{ borderLeft: 'none', borderRight: 'none', borderTop: 'none' }}>
        <div className="wf-hatch" style={{ position: 'absolute', inset: 0, opacity: .3 }} />
        <div style={{ position: 'absolute', left: 30, top: 40, maxWidth: 360 }}>
          <div className="wf-caption" style={{ color: WF.accent }}>New — Autumn 26</div>
          <div className="wf-handb" style={{ fontSize: 30, lineHeight: 1.05, marginTop: 8 }}>Precision, <i>milled</i><br/>in Helenaveen.</div>
          <div style={{ marginTop: 22, display: 'flex', gap: 10 }}>
            <Btn variant="solid">Shop the drop →</Btn>
            <Btn>Watch film</Btn>
          </div>
        </div>
        <div style={{ position: 'absolute', right: 30, top: 40, width: 260, height: 180 }} className="wf-img-clean">
          <div className="wf-hatch" style={{ position: 'absolute', inset: 0, opacity: .4 }} />
          <div style={{ position: 'absolute', bottom: 8, left: 10, fontFamily: WF.mono, fontSize: 9, color: WF.ink3, textTransform: 'uppercase' }}>flagship product · 4:3</div>
        </div>
      </Img>

      {/* G01 — Discipline split: 4 big visual tiles */}
      <div style={{ padding: '24px 24px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div className="wf-handb" style={{ fontSize: 20 }}>Where do you want to go?</div>
        <div className="wf-caption">Pick a lane</div>
      </div>
      <div style={{ padding: '0 24px 10px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {[
          { t: 'Builds', s: 'Complete replicas · DIO, Oracle, M-Adapter' },
          { t: 'Upgrades', s: 'Grips, FCUs, regs, barrels · by platform' },
          { t: 'Apparel', s: 'Jerseys, tees, headwear, patches' },
          { t: 'Competition', s: 'NSL, sponsored teams, pro loadouts' },
        ].map(x => (
          <div key={x.t} style={{ border: '1.5px solid ' + WF.ink, padding: 0, background: WF.paper, position: 'relative' }}>
            <Img h={100} style={{ border: 'none' }} />
            <div style={{ padding: 12 }}>
              <div className="wf-handb" style={{ fontSize: 18 }}>{x.t} →</div>
              <div style={{ fontSize: 11, color: WF.ink3, marginTop: 4 }}>{x.s}</div>
            </div>
          </div>
        ))}
      </div>
      <Annot top={270} right={30} arrow="tr" width={160} rotate={4}>same 4 tiles become the left rail on interior pages</Annot>

      {/* New drop strip */}
      <div style={{ padding: '28px 24px 10px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', borderTop: '1px solid ' + WF.ink4, marginTop: 22 }}>
        <div className="wf-handb" style={{ fontSize: 20 }}>New this week</div>
        <span className="wf-caption">View all →</span>
      </div>
      <div style={{ padding: '0 24px 14px', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
        {Array.from({length:5}).map((_,i) => (
          <div key={i}>
            <Img h={110} />
            <div style={{ fontSize: 12, marginTop: 4 }}>ESG Rust 0{i+1}</div>
            <div className="wf-mono">€—</div>
          </div>
        ))}
      </div>

      {/* Competition rail */}
      <div style={{ padding: '18px 24px', background: WF.paper2, borderTop: '1px solid ' + WF.ink, borderBottom: '1px solid ' + WF.ink, marginTop: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div>
            <div className="wf-caption" style={{ color: WF.accent }}>NSL · next event</div>
            <div className="wf-handb" style={{ fontSize: 20 }}>Barcelona · Nov 22 — livestreamed</div>
            <div style={{ fontSize: 12, color: WF.ink3, marginTop: 4 }}>12 Monk-sponsored teams competing · view loadouts</div>
          </div>
          <div style={{ flex: 1 }} />
          <Btn variant="acc">Event hub →</Btn>
        </div>
      </div>

      {/* From the workshop (journal) */}
      <div style={{ padding: '22px 24px 40px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 }}>
          <div className="wf-handb" style={{ fontSize: 20 }}>From the workshop</div>
          <span className="wf-caption">Journal →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
          {['How the ESG gets milled','Inside NSL Lisbon','Meet Team Orbit'].map((t,i) => (
            <div key={t}>
              <Img h={110} label="post 16:9" />
              <div className="wf-caption" style={{ marginTop: 6 }}>Build log · {i+2}m read</div>
              <div className="wf-handb" style={{ fontSize: 14, marginTop: 2 }}>{t}</div>
            </div>
          ))}
        </div>
      </div>
      <Annot top={60} left={360} arrow="bl" width={140} rotate={-4}>flat nav — no dropdowns</Annot>
    </div>
  </div>
);

// ───────── Screen 2: Builds hub (proves the left-rail pattern) ─────────
const IA_Builds = () => (
  <div className="wf-page" style={{ display: 'flex', flexDirection: 'column' }}>
    <BrowserBar url="monkcustoms.com/builds" />
    <MonkNav activeMenu="Builds" />
    <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
      <LeftRail active="Builds" />
      <div className="wf-scroll" style={{ flex: 1, padding: 0, position: 'relative' }}>
        {/* Intro strip */}
        <div style={{ padding: '20px 24px 14px', borderBottom: '1.5px solid ' + WF.ink }}>
          <div className="wf-caption">Builds · 6 complete replicas</div>
          <div className="wf-handb" style={{ fontSize: 32, marginTop: 4, lineHeight: 1 }}>Ready to run, out of the box.</div>
          <div style={{ fontSize: 13, color: WF.ink3, marginTop: 6, maxWidth: 540 }}>Complete, zeroed, pressure-tested. Pick one — or browse parts to build your own.</div>
        </div>

        {/* Big visual cards — no dropdown, the page IS the browse */}
        <div style={{ padding: '20px 24px 10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {[
            { t: 'DIO', s: 'Flagship. Milled receiver · HPA · comp-ready.', tag: 'hero' },
            { t: 'Oracle', s: 'Light frame · AEG · tournament legal.', tag: null },
            { t: 'M-Adapter rifle', s: 'Modular platform · swaps in 60 sec.', tag: 'new' },
            { t: 'Rust colorway', s: 'Limited — 8 units · Autumn 26 drop.', tag: 'drop' },
          ].map(x => (
            <div key={x.t} style={{ border: '1.5px solid ' + WF.ink, background: WF.paper, position: 'relative' }}>
              <Img h={160} style={{ border: 'none' }} />
              <div style={{ padding: 14 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                  <div className="wf-handb" style={{ fontSize: 22 }}>{x.t}</div>
                  {x.tag && <Pill acc style={{ fontSize: 9 }}>{x.tag}</Pill>}
                </div>
                <div style={{ fontSize: 12, color: WF.ink3, marginTop: 4 }}>{x.s}</div>
                <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <span className="wf-caption" style={{ flex: '0 0 auto' }}>View build →</span>
                  <span className="wf-mono" style={{ fontSize: 11, flex: '0 0 auto' }}>from €—</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Secondary row */}
        <div style={{ padding: '20px 24px 40px', borderTop: '1px solid ' + WF.ink4, marginTop: 14 }}>
          <div className="wf-caption" style={{ marginBottom: 10 }}>Also available</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {['Starter AEG','Training build','Display piece'].map(t => (
              <div key={t} style={{ border: '1.2px solid ' + WF.ink3, background: WF.paper }}>
                <Img h={90} style={{ border: 'none' }} />
                <div style={{ padding: 10 }}>
                  <div className="wf-handb" style={{ fontSize: 14 }}>{t}</div>
                  <div className="wf-mono" style={{ fontSize: 10, color: WF.ink3 }}>€—</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Annot top={6} right={20} arrow="tr" width={170} rotate={3}>no dropdown · hub page IS the browse</Annot>
      </div>
    </div>
  </div>
);

// ───────── Screen 3: Upgrades hub — visual tiles, no mega-menu (G02 + G04) ─────────
const IA_UpgradesHub = () => (
  <div className="wf-page" style={{ display: 'flex', flexDirection: 'column' }}>
    <BrowserBar url="monkcustoms.com/upgrades" />
    <MonkNav activeMenu="Upgrades" />
    <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
      <LeftRail active="Upgrades" />
      <div className="wf-scroll" style={{ flex: 1, padding: 0, position: 'relative' }}>
        {/* Intro strip */}
        <div style={{ padding: '20px 24px 14px', borderBottom: '1.5px solid ' + WF.ink }}>
          <div className="wf-caption">Upgrades · 94 parts</div>
          <div className="wf-handb" style={{ fontSize: 32, marginTop: 4, lineHeight: 1 }}>Upgrade what you already run.</div>
          <div style={{ fontSize: 13, color: WF.ink3, marginTop: 6, maxWidth: 540 }}>Grips, FCUs, regulators, barrels, internals — browse visually, or tell us your platform.</div>
        </div>

        {/* Fitment finder band */}
        <div style={{ padding: '14px 24px', background: WF.accentSoft, borderBottom: '1.5px solid ' + WF.accent, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 34, height: 34, border: '1.8px solid ' + WF.accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: WF.accent, fontSize: 18 }}>◎</div>
          <div style={{ flex: 1 }}>
            <div className="wf-handb" style={{ fontSize: 15, color: WF.accent }}>Fitment Finder</div>
            <div style={{ fontSize: 11, color: WF.ink2 }}>Tell us what you run — we'll filter to parts that fit.</div>
          </div>
          <Pill acc>Platform: M4 ▾</Pill>
          <Pill acc>Gen: OMG ▾</Pill>
          <Pill acc>Engine: Polarstar ▾</Pill>
          <Btn variant="acc">Apply →</Btn>
        </div>

        {/* Browse by part — BIG visual tiles, like home */}
        <div style={{ padding: '18px 24px 10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
            <div className="wf-handb" style={{ fontSize: 18 }}>Browse by part</div>
            <span className="wf-caption">4 categories · same visual language as home</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            {[
              { t: 'Trigger & control', s: 'Grips · FCUs · hop-ups · nozzles', n: '18' },
              { t: 'Air & flow', s: 'Regs · gauges · hoses · lines', n: '14' },
              { t: 'Frame', s: 'Receivers · handguards · barrels · adapters', n: '28' },
              { t: 'Small parts', s: 'Pins · springs · kits · tools', n: '34' },
            ].map(x => (
              <div key={x.t} style={{ border: '1.5px solid ' + WF.ink, padding: 0, background: WF.paper, position: 'relative' }}>
                <Img h={100} style={{ border: 'none' }} />
                <div style={{ padding: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <div className="wf-handb" style={{ fontSize: 17 }}>{x.t} →</div>
                    <span className="wf-mono" style={{ fontSize: 10, color: WF.ink3 }}>{x.n}</span>
                  </div>
                  <div style={{ fontSize: 11, color: WF.ink3, marginTop: 4 }}>{x.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Or by platform — secondary, smaller */}
        <div style={{ padding: '22px 24px 14px', borderTop: '1px solid ' + WF.ink4, marginTop: 14 }}>
          <div className="wf-caption" style={{ marginBottom: 10 }}>Or by platform</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            {[
              { t: 'M4 / AR', n: '52' },
              { t: 'AEG', n: '38' },
              { t: 'HPA', n: '24' },
              { t: 'GBB', n: '16' },
            ].map(p => (
              <div key={p.t} style={{ border: '1.2px solid ' + WF.ink3, background: WF.paper, padding: 0 }}>
                <Img h={60} style={{ border: 'none' }} />
                <div style={{ padding: '8px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div className="wf-handb" style={{ fontSize: 14 }}>{p.t}</div>
                  <span className="wf-mono" style={{ fontSize: 10, color: WF.ink3 }}>{p.n}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pros running it */}
        <div style={{ padding: '20px 24px 40px', borderTop: '1px solid ' + WF.ink4, marginTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
            <div className="wf-handb" style={{ fontSize: 18 }}>What the pros are running</div>
            <span className="wf-caption">NSL loadouts →</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {['Team Orbit','Team 2N','Team Nova'].map(t => (
              <div key={t}>
                <Img h={90} label="player · 16:9" />
                <div className="wf-handb" style={{ fontSize: 14, marginTop: 6 }}>{t} loadout</div>
                <div style={{ fontSize: 11, color: WF.ink3 }}>ESG · M-Adapter · Gorilla FCU · 3 more</div>
              </div>
            ))}
          </div>
        </div>
        <Annot top={110} right={30} arrow="tr" width={170} rotate={3}>only 4 part-cats (not 8) — editorial, not catalog</Annot>
        <Annot top={330} left={28} arrow="bl" width={140} rotate={-4}>platform = secondary, visual</Annot>
      </div>
    </div>
  </div>
);

// ───────── Screen 4: Competition hub (G05) ─────────
const IA_Competition = () => (
  <div className="wf-page" style={{ display: 'flex', flexDirection: 'column' }}>
    <BrowserBar url="monkcustoms.com/competition" />
    <MonkNav activeMenu="Competition" />
    <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
      <LeftRail active="Competition" />
      <div className="wf-scroll" style={{ flex: 1, padding: 0, position: 'relative' }}>
        {/* Hero event banner */}
        <Img h={180} clean style={{ borderLeft: 'none', borderRight: 'none', borderTop: 'none' }}>
          <div className="wf-hatch" style={{ position: 'absolute', inset: 0, opacity: .25 }} />
          <div style={{ position: 'relative', padding: '24px 28px', zIndex: 2 }}>
            <div className="wf-caption" style={{ color: WF.accent }}>Next · NSL Season 26 · Round 4</div>
            <div className="wf-handb" style={{ fontSize: 36, marginTop: 6, lineHeight: 1 }}>Barcelona · Nov 22</div>
            <div style={{ fontSize: 13, color: WF.ink3, marginTop: 6 }}>Livestreamed · 48 teams · 12 Monk-sponsored</div>
            <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
              <Btn variant="acc">Watch live →</Btn>
              <Btn>Event schedule</Btn>
            </div>
          </div>
        </Img>

        {/* Section tabs */}
        <div style={{ padding: '10px 24px', borderBottom: '1.5px solid ' + WF.ink, display: 'flex', gap: 18, fontSize: 13 }}>
          <span className="wf-handb" style={{ color: WF.accent, borderBottom: '2px solid ' + WF.accent, paddingBottom: 4 }}>Sponsored teams</span>
          <span style={{ color: WF.ink3 }}>Schedule</span>
          <span style={{ color: WF.ink3 }}>Pro loadouts</span>
          <span style={{ color: WF.ink3 }}>Past events</span>
          <span style={{ color: WF.ink3 }}>Apply for sponsorship →</span>
        </div>

        {/* Sponsored teams grid */}
        <div style={{ padding: '18px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {[
              { n: 'Team Orbit', r: 'EU · NL', p: 5, rank: '#2 NSL' },
              { n: 'Team 2N', r: 'EU · DE', p: 5, rank: '#7 NSL' },
              { n: 'Team Nova', r: 'EU · ES', p: 5, rank: '#11 NSL' },
              { n: 'Team Eclipse', r: 'US · CA', p: 5, rank: 'new' },
              { n: 'Team Forge', r: 'ASIA · JP', p: 5, rank: '#4 NSL-A' },
              { n: 'Team Monolith', r: 'EU · UK', p: 5, rank: '#9 NSL' },
            ].map(t => (
              <div key={t.n} style={{ border: '1.2px solid ' + WF.ink3, padding: 12 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <div style={{ width: 40, height: 40, background: WF.paper2, border: '1.2px solid ' + WF.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: WF.handb, fontSize: 16 }}>◊</div>
                  <div style={{ flex: 1 }}>
                    <div className="wf-handb" style={{ fontSize: 15 }}>{t.n}</div>
                    <div className="wf-mono" style={{ fontSize: 9 }}>{t.r} · {t.p} players · {t.rank}</div>
                  </div>
                </div>
                <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="wf-caption">View loadout →</span>
                  <Pill>Shop the setup</Pill>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Apply for sponsorship CTA */}
        <div style={{ padding: '20px 24px', borderTop: '1px solid ' + WF.ink, background: WF.paper2, display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ flex: 1 }}>
            <div className="wf-handb" style={{ fontSize: 20 }}>Got a team? Apply for sponsorship.</div>
            <div style={{ fontSize: 12, color: WF.ink3, marginTop: 4 }}>Three tiers — Monk-backed, Monk-supported, Monk-affiliate. Applications open year-round.</div>
          </div>
          <Btn variant="acc">Apply →</Btn>
        </div>
        <Annot top={220} left={28} arrow="bl" width={160} rotate={-4}>left rail persists — one click back to any lane</Annot>
      </div>
    </div>
  </div>
);

Object.assign(window, { IA_Home, IA_Builds, IA_UpgradesHub, IA_Competition });
