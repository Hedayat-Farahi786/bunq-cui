/* Activity screen */
const ActivityScreen = ({ go, hideBalance }) => {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');

  let txs = TRANSACTIONS;
  if (filter === 'in') txs = txs.filter(t => t.amount > 0);
  if (filter === 'out') txs = txs.filter(t => t.amount < 0);
  if (filter === 'pending') txs = txs.filter(t => t.pending);
  if (search) txs = txs.filter(t => t.merchant.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase()));

  // Group by month/day label
  const groups = useMemo(() => {
    const g = {};
    txs.forEach(t => {
      const k = t.time.includes(',') ? t.time.split(',')[0] : (t.time.startsWith('Apr') ? 'April' : t.time);
      (g[k] = g[k] || []).push(t);
    });
    return g;
  }, [txs]);

  const netIn = TRANSACTIONS.filter(t => t.amount > 0).reduce((a, t) => a + t.amount, 0);
  const netOut = TRANSACTIONS.filter(t => t.amount < 0).reduce((a, t) => a + t.amount, 0);

  return (
    <Screen label="04 Activity">
      <TopBar title="Activity" right={<IconBtn icon={Icons.filter} />} />

      {/* Search */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '0 14px', height: 42,
        borderRadius: 12, background: 'var(--surface)', border: '1px solid var(--border-soft)',
        marginBottom: 14,
      }}>
        <span style={{ color: 'var(--text-secondary)' }}>{React.cloneElement(Icons.search, { size: 16 })}</span>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search transactions"
          style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', color: 'var(--text-primary)', fontSize: 13, fontFamily: 'var(--font)', fontWeight: 500 }} />
      </div>

      {/* Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
        <div style={{ padding: 14, borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--border-soft)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--green)' }}>{React.cloneElement(Icons.arrowDown, { size: 14 })}<span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Money in</span></div>
          <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>{hideBalance ? '••••' : `€${netIn.toFixed(2)}`}</div>
        </div>
        <div style={{ padding: 14, borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--border-soft)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--orange)' }}>{React.cloneElement(Icons.arrowUp, { size: 14 })}<span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Money out</span></div>
          <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>{hideBalance ? '••••' : `€${Math.abs(netOut).toFixed(2)}`}</div>
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '4px 0 10px', margin: '0 -20px', paddingLeft: 20, paddingRight: 20 }} className="noscroll">
        {[
          { k: 'all', l: 'All' },
          { k: 'in', l: 'Incoming' },
          { k: 'out', l: 'Outgoing' },
          { k: 'pending', l: 'Pending' },
        ].map(f => <Chip key={f.k} selected={filter === f.k} onClick={() => setFilter(f.k)}>{f.l}</Chip>)}
      </div>

      {/* List grouped */}
      {Object.keys(groups).map(k => (
        <div key={k} style={{ marginTop: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 4px 8px' }}>{k}</div>
          <div style={{ borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--border-soft)', padding: '2px 14px' }}>
            {groups[k].map((tx, i) => (
              <div key={tx.id} style={{ borderTop: i > 0 ? '1px solid var(--border-soft)' : 'none' }}>
                <TxRow tx={tx} hideAmount={hideBalance} onClick={() => setSelected(tx)} />
              </div>
            ))}
          </div>
        </div>
      ))}
      {txs.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>◎</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-soft)' }}>No transactions</div>
          <div style={{ fontSize: 12, marginTop: 4 }}>Try a different filter</div>
        </div>
      )}

      <Sheet open={!!selected} onClose={() => setSelected(null)} title="Transaction">
        {selected && <TxDetail tx={selected} />}
      </Sheet>
    </Screen>
  );
};

const TxDetail = ({ tx }) => (
  <div>
    <div style={{ textAlign: 'center', padding: '8px 0 24px' }}>
      <div style={{
        width: 64, height: 64, borderRadius: 18,
        background: tx.iconBg || 'var(--surface-raised)',
        color: tx.iconColor || 'var(--text-soft)',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>{tx.icon ? React.cloneElement(tx.icon, { size: 28 }) : <span style={{ fontSize: 22, fontWeight: 800 }}>{tx.merchant[0]}</span>}</div>
      <div style={{ fontSize: 15, fontWeight: 700, marginTop: 14 }}>{tx.merchant}</div>
      <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em', marginTop: 8, color: tx.amount > 0 ? 'var(--green)' : 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>
        {tx.amount > 0 ? '+' : '−'}€{Math.abs(tx.amount).toFixed(2)}
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{tx.time}</div>
    </div>
    <div style={{ borderRadius: 16, background: 'var(--surface)', border: '1px solid var(--border-soft)', overflow: 'hidden' }}>
      <Row label="Category" value={tx.category} />
      <Row label="Status" value={tx.pending ? 'Pending' : 'Completed'} valueColor={tx.pending ? 'var(--yellow)' : 'var(--green)'} />
      <Row label="Card" value="Arc Metal · •• 4218" />
      <Row label="Reference" value={`arc-${tx.id.toString().padStart(8, '0')}`} />
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14 }}>
      <Btn variant="secondary" size="md">Add note</Btn>
      <Btn variant="secondary" size="md">Split</Btn>
    </div>
  </div>
);

Object.assign(window, { ActivityScreen, TxDetail });
