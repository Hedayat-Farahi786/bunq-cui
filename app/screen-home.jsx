/* Home screen */
const HomeScreen = ({ go, hideBalance, setHideBalance, accent }) => {
  const [activeCard, setActiveCard] = useState(0);
  const balance = 12847.63;
  const monthSpend = 2184.70;

  return (
    <Screen label="01 Home">
      <TopBar
        title={
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 999,
              background: `conic-gradient(from 180deg at 50% 50%, ${accent}, #47befe, transparent 60%, ${accent})`,
              position: 'relative', flexShrink: 0,
            }}>
              <div style={{ position: 'absolute', inset: 5, borderRadius: 999, background: '#0a0b0a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, letterSpacing: '-0.02em' }}>A</div>
            </div>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.02em', textTransform: 'uppercase' }}>Good morning</div>
              <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.02em' }}>Alex</div>
            </div>
          </div>
        }
        right={
          <>
            <IconBtn icon={Icons.qr} onClick={() => go('pay')} />
            <IconBtn icon={Icons.bell} badge />
          </>
        }
      />

      {/* Balance hero */}
      <div style={{
        background: 'linear-gradient(180deg, rgba(0,128,255,0.10), transparent 85%)',
        borderRadius: 24,
        padding: '22px 20px 20px',
        border: '1px solid var(--border-soft)',
        marginTop: 4,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Total balance · EUR</span>
          <button className="tap" onClick={() => setHideBalance(!hideBalance)} style={{
            background: 'transparent', border: 'none', cursor: 'pointer',
            color: 'var(--text-secondary)', display: 'flex', padding: 4,
          }}>
            {hideBalance ? Icons.eyeOff : Icons.eye}
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 10 }}>
          <span style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
            {hideBalance ? '••••••' : `€${Math.floor(balance).toLocaleString()}`}
          </span>
          {!hideBalance && <span style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '-0.02em' }}>.{(balance % 1).toFixed(2).slice(2)}</span>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            padding: '3px 9px 3px 7px', borderRadius: 999,
            background: 'rgba(52,211,153,0.15)',
            color: 'var(--green)', fontSize: 12, fontWeight: 700,
          }}>
            {React.cloneElement(Icons.arrowUp, { size: 11, sw: 2.6 })} 2.4%
          </span>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>vs last month</span>
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ display: 'flex', gap: 8, marginTop: 16, overflowX: 'auto', paddingBottom: 4 }} className="noscroll">
        <ActionPill type="send" label="Pay" onClick={() => go('pay')} />
        <ActionPill type="request" label="Request" onClick={() => go('pay')} />
        <ActionPill type="topup" label="Top up" />
        <ActionPill type="exchange" label="Exchange" />
      </div>

      {/* Cards carousel */}
      <SectionHeader title="Cards" action="Manage →" />
      <div style={{ display: 'flex', gap: 12, overflowX: 'auto', padding: '4px 0', margin: '0 -20px', paddingLeft: 20, paddingRight: 20 }} className="noscroll" onScroll={e => {
        const i = Math.round(e.target.scrollLeft / (e.target.children[0]?.offsetWidth + 12 || 1));
        setActiveCard(i);
      }}>
        {CARDS_DATA.map((c, i) => <CardTile key={c.id} card={c} small onClick={() => go('cards')} />)}
      </div>

      {/* Monthly spend */}
      <div style={{
        marginTop: 20,
        padding: '18px 18px 16px',
        borderRadius: 20,
        background: 'var(--surface)',
        border: '1px solid var(--border-soft)',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600 }}>Spent this month</div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.03em', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>
              {hideBalance ? '••••' : `€${monthSpend.toFixed(2)}`}
            </div>
          </div>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>of €3,200 budget</span>
        </div>
        {/* Stacked segmented bar */}
        <div style={{ display: 'flex', height: 8, borderRadius: 999, overflow: 'hidden', gap: 2, background: 'var(--surface-raised)' }}>
          <div style={{ width: '28%', background: 'var(--orange)' }} />
          <div style={{ width: '18%', background: 'var(--blue)' }} />
          <div style={{ width: '12%', background: 'var(--purple)' }} />
          <div style={{ width: '10%', background: 'var(--green)' }} />
          <div style={{ width: '32%', background: 'transparent' }} />
        </div>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 14 }}>
          {[
            { c: 'var(--orange)', l: 'Food', v: '€612' },
            { c: 'var(--blue)', l: 'Transport', v: '€392' },
            { c: 'var(--purple)', l: 'Shopping', v: '€261' },
            { c: 'var(--green)', l: 'Other', v: '€218' },
          ].map(k => (
            <div key={k.l} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ width: 8, height: 8, borderRadius: 999, background: k.c }} />
              <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600 }}>{k.l}</span>
              <span style={{ fontSize: 12, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{hideBalance ? '••' : k.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Savings goals preview */}
      <SectionHeader title="Saving goals" action="View all →" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {GOALS.slice(0, 2).map(g => (
          <div key={g.id} className="tap" style={{
            padding: 14, borderRadius: 18,
            background: 'var(--surface)',
            border: '1px solid var(--border-soft)',
            cursor: 'pointer',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 22 }}>{g.emoji}</span>
              <span style={{ fontSize: 11, color: g.color, fontWeight: 800 }}>{Math.round((g.current / g.target) * 100)}%</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '-0.01em' }}>{g.name}</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>
              €{g.current.toLocaleString()} / €{g.target.toLocaleString()}
            </div>
            <div style={{ height: 4, borderRadius: 999, background: 'var(--surface-raised)', marginTop: 10, overflow: 'hidden' }}>
              <div style={{ width: `${(g.current / g.target) * 100}%`, height: '100%', background: g.color }} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <SectionHeader title="Recent activity" action="See all →" />
      <div style={{
        borderRadius: 18,
        background: 'var(--surface)',
        border: '1px solid var(--border-soft)',
        padding: '2px 14px',
      }}>
        {TRANSACTIONS.slice(0, 4).map((tx, i) => (
          <div key={tx.id} style={{ borderTop: i > 0 ? '1px solid var(--border-soft)' : 'none' }}>
            <TxRow tx={tx} hideAmount={hideBalance} onClick={() => go('activity')} />
          </div>
        ))}
      </div>
    </Screen>
  );
};

// Small card tile used in home carousel
const CardTile = ({ card, small, onClick }) => (
  <div className="tap" onClick={onClick} style={{
    flexShrink: 0,
    width: small ? 220 : '100%',
    aspectRatio: '1.58 / 1',
    borderRadius: 18,
    background: card.gradient,
    padding: 16,
    position: 'relative',
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.06)',
    boxShadow: '0 18px 40px rgba(0,0,0,0.4)',
    cursor: 'pointer',
    color: card.accentColor,
    fontFamily: 'var(--font)',
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
  }}>
    {/* metallic shimmer */}
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.06) 50%, transparent 70%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 6s linear infinite',
      pointerEvents: 'none',
    }} />
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative' }}>
      <div>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.18em', opacity: 0.7 }}>{card.tier}</div>
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 2 }}>{card.name}</div>
      </div>
      {card.frozen ? <span style={{ fontSize: 12, color: '#47befe', display: 'flex', alignItems: 'center', gap: 4, fontWeight: 700 }}>{React.cloneElement(Icons.snowflake, { size: 14 })}Frozen</span> : null}
    </div>
    <div style={{ position: 'relative' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.12em', opacity: 0.85, fontWeight: 500 }}>•••• {card.last4}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 6 }}>
        <div style={{ fontSize: 10, opacity: 0.7, letterSpacing: '0.04em', fontWeight: 600 }}>{card.type}</div>
        <div style={{ fontSize: 14, fontWeight: 800, fontStyle: 'italic', letterSpacing: '-0.03em', opacity: 0.9 }}>arc</div>
      </div>
    </div>
  </div>
);

Object.assign(window, { HomeScreen, CardTile });
