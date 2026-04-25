/* Cards screen */
const CardsScreen = ({ go, hideBalance }) => {
  const [cards, setCards] = useState(CARDS_DATA);
  const [selected, setSelected] = useState(0);
  const card = cards[selected];

  const toggleFreeze = () => {
    setCards(cards.map((c, i) => i === selected ? { ...c, frozen: !c.frozen } : c));
  };

  const controls = [
    { key: 'freeze', label: card.frozen ? 'Unfreeze card' : 'Freeze card', icon: Icons.snowflake, active: card.frozen, onClick: toggleFreeze, color: 'var(--blue-soft)' },
    { key: 'online', label: 'Online payments', icon: Icons.globe, toggle: true, defaultOn: true },
    { key: 'contactless', label: 'Contactless', icon: Icons.bolt, toggle: true, defaultOn: true },
    { key: 'atm', label: 'ATM withdrawals', icon: Icons.wallet, toggle: true, defaultOn: true },
    { key: 'abroad', label: 'Use abroad', icon: Icons.shield, toggle: true, defaultOn: false },
  ];

  const [toggles, setToggles] = useState(
    controls.reduce((a, c) => ({ ...a, [c.key]: c.defaultOn }), {})
  );

  return (
    <Screen label="02 Cards">
      <TopBar title="Cards" right={<IconBtn icon={Icons.plus} />} />

      {/* Card swiper */}
      <div style={{
        display: 'flex', gap: 12, overflowX: 'auto', padding: '8px 0 4px',
        margin: '0 -20px', paddingLeft: 20, paddingRight: 20,
        scrollSnapType: 'x mandatory',
      }} className="noscroll">
        {cards.map((c, i) => (
          <div key={c.id} onClick={() => setSelected(i)} style={{
            flexShrink: 0, width: 300, scrollSnapAlign: 'center',
            opacity: selected === i ? 1 : 0.5,
            transition: 'opacity 0.2s, transform 0.25s',
            transform: selected === i ? 'scale(1)' : 'scale(0.94)',
          }}>
            <BigCard card={c} />
          </div>
        ))}
      </div>

      {/* Dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 14, marginBottom: 8 }}>
        {cards.map((_, i) => (
          <span key={i} onClick={() => setSelected(i)} style={{
            width: selected === i ? 20 : 6, height: 6,
            borderRadius: 999,
            background: selected === i ? 'var(--text-primary)' : 'var(--border)',
            transition: 'all 0.2s', cursor: 'pointer',
          }} />
        ))}
      </div>

      {/* Balance on card */}
      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Available</div>
        <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.035em', marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
          {hideBalance ? '••••' : `€${card.balance.toFixed(2)}`}
        </div>
      </div>

      {/* Action buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginTop: 18 }}>
        <ActionBtn icon={Icons.snowflake} label={card.frozen ? 'Unfreeze' : 'Freeze'} active={card.frozen} onClick={toggleFreeze} />
        <ActionBtn icon={Icons.settings} label="Settings" />
        <ActionBtn icon={Icons.more} label="More" />
      </div>

      {/* Controls */}
      <div style={{
        marginTop: 20,
        borderRadius: 18,
        background: 'var(--surface)',
        border: '1px solid var(--border-soft)',
        overflow: 'hidden',
      }}>
        {controls.map((ctrl, i) => (
          <div key={ctrl.key} style={{
            display: 'flex', alignItems: 'center', gap: 14,
            padding: '14px 16px',
            borderTop: i > 0 ? '1px solid var(--border-soft)' : 'none',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--surface-raised)', color: ctrl.color || 'var(--text-soft)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>{React.cloneElement(ctrl.icon, { size: 18 })}</div>
            <div style={{ flex: 1, fontSize: 14, fontWeight: 700 }}>{ctrl.label}</div>
            {ctrl.toggle ? (
              <Toggle on={toggles[ctrl.key]} onChange={v => setToggles({ ...toggles, [ctrl.key]: v })} />
            ) : (
              <span style={{ color: 'var(--text-muted)' }}>{React.cloneElement(Icons.chevR, { size: 16 })}</span>
            )}
          </div>
        ))}
      </div>

      <SectionHeader title="Card transactions" />
      <div style={{ borderRadius: 18, background: 'var(--surface)', border: '1px solid var(--border-soft)', padding: '2px 14px' }}>
        {TRANSACTIONS.slice(0, 3).map((tx, i) => (
          <div key={tx.id} style={{ borderTop: i > 0 ? '1px solid var(--border-soft)' : 'none' }}>
            <TxRow tx={tx} hideAmount={hideBalance} />
          </div>
        ))}
      </div>
    </Screen>
  );
};

// Big card with chip & mag stripe feel
const BigCard = ({ card }) => (
  <div style={{
    width: '100%',
    aspectRatio: '1.58 / 1',
    borderRadius: 22,
    background: card.gradient,
    padding: 22,
    position: 'relative',
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.08)',
    boxShadow: '0 30px 60px rgba(0,0,0,0.55)',
    color: card.accentColor,
    fontFamily: 'var(--font)',
    display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
  }}>
    {/* metallic shimmer */}
    <div style={{
      position: 'absolute', inset: 0,
      background: 'linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.10) 50%, transparent 75%)',
      backgroundSize: '200% 100%',
      animation: 'shimmer 5s linear infinite',
      pointerEvents: 'none',
    }} />
    {/* Radial highlight */}
    <div style={{
      position: 'absolute', top: -40, right: -40,
      width: 180, height: 180, borderRadius: 999,
      background: 'radial-gradient(circle, rgba(255,255,255,0.12), transparent 70%)',
      pointerEvents: 'none',
    }} />
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative' }}>
      <div>
        <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '0.22em', opacity: 0.7 }}>{card.tier}</div>
        <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 4 }}>{card.name}</div>
      </div>
      {/* Chip */}
      <div style={{
        width: 36, height: 28, borderRadius: 6,
        background: 'linear-gradient(135deg,#b8a47a,#d9c897 40%,#8d7840)',
        position: 'relative', border: '1px solid rgba(0,0,0,0.2)',
      }}>
        <div style={{ position: 'absolute', inset: 4, border: '1px solid rgba(0,0,0,0.35)', borderRadius: 3 }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, background: 'rgba(0,0,0,0.25)' }} />
      </div>
    </div>

    <div style={{ position: 'relative' }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, letterSpacing: '0.22em', fontWeight: 500, opacity: 0.9 }}>
        •••• •••• •••• {card.last4}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 12 }}>
        <div>
          <div style={{ fontSize: 8, opacity: 0.55, letterSpacing: '0.14em', fontWeight: 700 }}>CARDHOLDER</div>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.05em', marginTop: 2 }}>ALEX RIVERA</div>
        </div>
        <div style={{ fontSize: 20, fontWeight: 800, fontStyle: 'italic', letterSpacing: '-0.04em', opacity: 0.95 }}>arc</div>
      </div>
    </div>

    {/* Frozen overlay */}
    {card.frozen && (
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(15, 30, 50, 0.55)',
        backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: 8,
        color: '#eaf3ff',
      }}>
        <span style={{ fontSize: 32 }}>{Icons.snowflake}</span>
        <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Frozen</span>
      </div>
    )}
  </div>
);

const ActionBtn = ({ icon, label, active, onClick }) => (
  <button className="tap" onClick={onClick} style={{
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    gap: 6, padding: '12px 8px',
    borderRadius: 14,
    background: active ? 'rgba(0,128,255,0.14)' : 'var(--surface)',
    border: active ? '1px solid rgba(0,128,255,0.4)' : '1px solid var(--border-soft)',
    color: active ? 'var(--blue-soft)' : 'var(--text-primary)',
    cursor: 'pointer', fontFamily: 'var(--font)',
  }}>
    {React.cloneElement(icon, { size: 20 })}
    <span style={{ fontSize: 12, fontWeight: 700 }}>{label}</span>
  </button>
);

const Toggle = ({ on, onChange }) => (
  <button onClick={() => onChange(!on)} style={{
    width: 44, height: 26, borderRadius: 999,
    background: on ? 'var(--blue)' : 'var(--surface-raised)',
    border: 'none', cursor: 'pointer', padding: 2,
    display: 'flex', alignItems: 'center',
    transition: 'background 0.2s',
  }}>
    <span style={{
      width: 22, height: 22, borderRadius: 999, background: '#fff',
      transform: on ? 'translateX(18px)' : 'translateX(0)',
      transition: 'transform 0.22s cubic-bezier(0.2,0.9,0.3,1.1)',
      boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
    }} />
  </button>
);

Object.assign(window, { CardsScreen, BigCard, Toggle });
