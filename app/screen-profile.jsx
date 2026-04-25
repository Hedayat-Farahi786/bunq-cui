/* Profile screen */
const ProfileScreen = ({ go, hideBalance, setHideBalance, accent }) => {
  return (
    <Screen label="05 Profile">
      <TopBar title="You" right={<IconBtn icon={Icons.settings} />} />

      {/* Profile header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '18px 16px', borderRadius: 20, background: 'var(--surface)', border: '1px solid var(--border-soft)' }}>
        <Avatar name="Alex Rivera" color={`conic-gradient(from 180deg, ${accent}, #47befe, #8b5cf6, ${accent})`} size={60} online />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.02em' }}>Alex Rivera</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>@arivera · Berlin, DE</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 6, padding: '3px 8px', borderRadius: 999, background: 'rgba(139,92,246,0.15)', color: 'var(--purple)', fontSize: 10, fontWeight: 800, letterSpacing: '0.08em' }}>
            <span style={{ width: 6, height: 6, borderRadius: 999, background: 'var(--purple)' }} />
            METAL MEMBER
          </div>
        </div>
        <IconBtn icon={Icons.chevR} />
      </div>

      {/* Goals */}
      <SectionHeader title="Saving goals" action="+ New" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {GOALS.map(g => {
          const pct = Math.round((g.current / g.target) * 100);
          return (
            <div key={g.id} className="tap" style={{ padding: 14, borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--border-soft)', cursor: 'pointer' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <span style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--surface-raised)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{g.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{g.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontVariantNumeric: 'tabular-nums' }}>
                    {hideBalance ? '••••' : `€${g.current.toLocaleString()}`} of €{g.target.toLocaleString()}
                  </div>
                </div>
                <span style={{ fontSize: 14, fontWeight: 800, color: g.color }}>{pct}%</span>
              </div>
              <div style={{ height: 6, borderRadius: 999, background: 'var(--surface-raised)', overflow: 'hidden' }}>
                <div style={{ width: `${pct}%`, height: '100%', background: g.color, borderRadius: 999 }} />
              </div>
            </div>
          );
        })}
      </div>

      <SectionHeader title="Account" />
      <MenuGroup items={[
        { icon: Icons.user, label: 'Personal details', right: 'Verified', rightColor: 'var(--green)' },
        { icon: Icons.card, label: 'Cards & limits' },
        { icon: Icons.shield, label: 'Security & privacy' },
        { icon: Icons.globe, label: 'Linked accounts', right: '3' },
      ]} />

      <SectionHeader title="Preferences" />
      <MenuGroup items={[
        { icon: Icons.eyeOff, label: 'Hide balances', toggle: true, on: hideBalance, onToggle: () => setHideBalance(!hideBalance) },
        { icon: Icons.bell, label: 'Notifications', right: 'On' },
        { icon: Icons.settings, label: 'Appearance', right: 'Dark' },
      ]} />

      <SectionHeader title="Support" />
      <MenuGroup items={[
        { icon: Icons.shield, label: 'Help center' },
        { icon: Icons.send, label: 'Contact us' },
        { icon: Icons.x, label: 'Sign out', destructive: true },
      ]} />

      <div style={{ textAlign: 'center', margin: '28px 0 20px', fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
        Arc Finance · v1.0.0 · Build 2026.04.25
      </div>
    </Screen>
  );
};

const MenuGroup = ({ items }) => (
  <div style={{ borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--border-soft)', overflow: 'hidden' }}>
    {items.map((it, i) => (
      <div key={i} className="tap" style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px',
        borderTop: i > 0 ? '1px solid var(--border-soft)' : 'none',
        cursor: 'pointer',
      }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10,
          background: it.destructive ? 'rgba(240,68,56,0.14)' : 'var(--surface-raised)',
          color: it.destructive ? 'var(--red)' : 'var(--text-soft)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>{React.cloneElement(it.icon, { size: 16 })}</div>
        <div style={{ flex: 1, fontSize: 14, fontWeight: 700, color: it.destructive ? 'var(--red)' : 'var(--text-primary)' }}>{it.label}</div>
        {it.toggle ? (
          <Toggle on={it.on} onChange={it.onToggle} />
        ) : (
          <>
            {it.right && <span style={{ fontSize: 12, fontWeight: 700, color: it.rightColor || 'var(--text-muted)' }}>{it.right}</span>}
            {!it.destructive && <span style={{ color: 'var(--text-muted)' }}>{React.cloneElement(Icons.chevR, { size: 16 })}</span>}
          </>
        )}
      </div>
    ))}
  </div>
);

Object.assign(window, { ProfileScreen, MenuGroup });
