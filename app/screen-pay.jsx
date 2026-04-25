/* Pay screen — multi-step flow */
const PayScreen = ({ go, hideBalance }) => {
  const [step, setStep] = useState('contact'); // contact → amount → review → success
  const [contact, setContact] = useState(null);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [query, setQuery] = useState('');

  const reset = () => { setStep('contact'); setContact(null); setAmount(''); setNote(''); };

  if (step === 'success') {
    return <SuccessStep contact={contact} amount={amount} onDone={() => { reset(); go('home'); }} />;
  }

  return (
    <Screen label={`03 Pay · ${step}`}>
      <TopBar
        left={
          <button className="tap" onClick={() => step === 'contact' ? go('home') : setStep(step === 'review' ? 'amount' : 'contact')} style={{
            width: 38, height: 38, borderRadius: 12,
            background: 'var(--surface)', border: '1px solid var(--border-soft)',
            color: 'var(--text-primary)', cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          }}>{React.cloneElement(Icons.arrowLeft, { size: 18 })}</button>
        }
        title={<h1 style={{ margin: 0, fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em' }}>
          {step === 'contact' && 'Send money'}
          {step === 'amount' && 'Enter amount'}
          {step === 'review' && 'Review'}
        </h1>}
      />

      {/* Progress */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 18 }}>
        {['contact', 'amount', 'review'].map((s, i) => {
          const stepIdx = { contact: 0, amount: 1, review: 2 }[step];
          return <div key={s} style={{
            flex: 1, height: 3, borderRadius: 999,
            background: i <= stepIdx ? 'var(--blue)' : 'var(--surface-raised)',
            transition: 'background 0.3s',
          }} />;
        })}
      </div>

      {step === 'contact' && <ContactStep contact={contact} setContact={setContact} query={query} setQuery={setQuery} onNext={() => setStep('amount')} />}
      {step === 'amount' && <AmountStep amount={amount} setAmount={setAmount} note={note} setNote={setNote} contact={contact} onNext={() => setStep('review')} />}
      {step === 'review' && <ReviewStep contact={contact} amount={amount} note={note} onConfirm={() => setStep('success')} />}
    </Screen>
  );
};

const ContactStep = ({ contact, setContact, query, setQuery, onNext }) => {
  const filtered = CONTACTS.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    c.handle.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '0 14px', height: 46,
        borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--border-soft)',
        marginBottom: 18,
      }}>
        <span style={{ color: 'var(--text-secondary)' }}>{React.cloneElement(Icons.search, { size: 18 })}</span>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search name, handle or IBAN"
          style={{
            flex: 1, border: 'none', outline: 'none', background: 'transparent',
            color: 'var(--text-primary)', fontSize: 14, fontFamily: 'var(--font)',
            fontWeight: 500,
          }}
        />
      </div>

      {/* Frequent */}
      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>Frequent</div>
      <div style={{ display: 'flex', gap: 14, overflowX: 'auto', margin: '0 -20px 20px', padding: '4px 20px 10px' }} className="noscroll">
        {CONTACTS.slice(0, 5).map(c => (
          <button key={c.id} className="tap" onClick={() => { setContact(c); onNext(); }} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            minWidth: 60,
          }}>
            <Avatar name={c.name} color={c.color} size={54} online={c.online} />
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-soft)', maxWidth: 60, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name.split(' ')[0]}</span>
          </button>
        ))}
      </div>

      <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>All contacts</div>
      <div style={{ borderRadius: 18, background: 'var(--surface)', border: '1px solid var(--border-soft)', overflow: 'hidden' }}>
        {filtered.map((c, i) => (
          <div key={c.id} className="tap" onClick={() => { setContact(c); onNext(); }} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 14px', cursor: 'pointer',
            borderTop: i > 0 ? '1px solid var(--border-soft)' : 'none',
          }}>
            <Avatar name={c.name} color={c.color} size={40} online={c.online} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{c.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{c.handle}</div>
            </div>
            <span style={{ color: 'var(--text-muted)' }}>{React.cloneElement(Icons.chevR, { size: 16 })}</span>
          </div>
        ))}
        {filtered.length === 0 && <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>No contacts</div>}
      </div>
    </div>
  );
};

const AmountStep = ({ amount, setAmount, note, setNote, contact, onNext }) => {
  const press = (v) => {
    if (v === 'back') return setAmount(a => a.slice(0, -1));
    if (v === '.' && amount.includes('.')) return;
    if (amount.includes('.') && amount.split('.')[1]?.length >= 2) return;
    setAmount(a => (a === '0' && v !== '.' ? v : a + v));
  };
  const display = amount || '0';
  const [int, dec] = display.split('.');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100% - 60px)' }}>
      {/* Contact header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <Avatar name={contact.name} color={contact.color} size={36} online={contact.online} />
        <div>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600 }}>Sending to</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>{contact.name}</div>
        </div>
      </div>

      {/* Amount */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, color: amount ? 'var(--orange)' : 'var(--text-muted)' }}>
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em' }}>€</span>
          <span style={{ fontSize: 64, fontWeight: 800, letterSpacing: '-0.05em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{int}</span>
          {dec !== undefined && <span style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.03em', opacity: 0.8 }}>.{dec.padEnd(2, '0').slice(0, 2)}</span>}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>Available: €12,847.63</div>

        {/* Quick amounts */}
        <div style={{ display: 'flex', gap: 8, marginTop: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
          {[10, 25, 50, 100].map(v => (
            <Chip key={v} onClick={() => setAmount(String(v))}>€{v}</Chip>
          ))}
        </div>

        <input
          value={note}
          onChange={e => setNote(e.target.value)}
          placeholder="What's it for?"
          style={{
            marginTop: 22, width: '80%', textAlign: 'center',
            border: 'none', borderBottom: '1px solid var(--border)',
            background: 'transparent', outline: 'none', padding: '8px 0',
            color: 'var(--text-primary)', fontSize: 14, fontFamily: 'var(--font)',
          }}
        />
      </div>

      {/* Custom keypad */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, margin: '12px 0' }}>
        {['1','2','3','4','5','6','7','8','9','.','0','back'].map(k => (
          <button key={k} className="tap" onClick={() => press(k)} style={{
            height: 52, borderRadius: 14, background: 'transparent',
            border: 'none', cursor: 'pointer',
            color: 'var(--text-primary)', fontSize: 22, fontWeight: 700,
            fontFamily: 'var(--font)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {k === 'back' ? React.cloneElement(Icons.arrowLeft, { size: 22 }) : k}
          </button>
        ))}
      </div>

      <Btn variant="primary" size="lg" fullWidth disabled={!amount || parseFloat(amount) <= 0}
        onClick={onNext} icon={React.cloneElement(Icons.arrowRight, { size: 18, sw: 2.2 })}>
        Continue
      </Btn>
    </div>
  );
};

const ReviewStep = ({ contact, amount, note, onConfirm }) => {
  const [loading, setLoading] = useState(false);
  const confirm = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onConfirm(); }, 1100);
  };
  return (
    <div>
      <div style={{ textAlign: 'center', padding: '20px 0 28px' }}>
        <Avatar name={contact.name} color={contact.color} size={72} />
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 600, marginTop: 14, letterSpacing: '0.04em', textTransform: 'uppercase' }}>You're sending</div>
        <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: '-0.04em', marginTop: 4, color: 'var(--orange)', fontVariantNumeric: 'tabular-nums' }}>
          €{parseFloat(amount).toFixed(2)}
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-soft)', fontWeight: 600, marginTop: 4 }}>to {contact.name}</div>
      </div>

      <div style={{ borderRadius: 18, background: 'var(--surface)', border: '1px solid var(--border-soft)', overflow: 'hidden' }}>
        <Row label="From" value="Arc Metal · •• 4218" />
        <Row label="Delivery" value="Instant · free" valueColor="var(--green)" />
        <Row label="When" value="Today, now" />
        {note && <Row label="Note" value={note} />}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 18, padding: 14, borderRadius: 14, background: 'rgba(0,128,255,0.08)', border: '1px solid rgba(0,128,255,0.2)' }}>
        <span style={{ color: 'var(--blue-soft)' }}>{React.cloneElement(Icons.shield, { size: 20 })}</span>
        <div style={{ fontSize: 12, color: 'var(--text-soft)', fontWeight: 500 }}>
          Hold to confirm. You'll be asked to authenticate with Face ID.
        </div>
      </div>

      <div style={{ marginTop: 22 }}>
        <Btn variant="primary" size="lg" fullWidth onClick={confirm} disabled={loading}>
          {loading ? 'Sending…' : 'Slide to send'}
        </Btn>
      </div>
    </div>
  );
};

const Row = ({ label, value, valueColor }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderTop: '1px solid var(--border-soft)' }}>
    <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>{label}</span>
    <span style={{ fontSize: 13, color: valueColor || 'var(--text-primary)', fontWeight: 700 }}>{value}</span>
  </div>
);

const SuccessStep = ({ contact, amount, onDone }) => (
  <Screen label="03 Pay · success">
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingTop: 40, paddingBottom: 140, textAlign: 'center' }}>
      <div style={{
        width: 86, height: 86, borderRadius: 999,
        background: 'rgba(52,211,153,0.15)',
        border: '1px solid rgba(52,211,153,0.35)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--green)',
        animation: 'popIn 0.45s cubic-bezier(0.3,1.6,0.3,1)',
      }}>
        {React.cloneElement(Icons.check, { size: 42, sw: 3 })}
      </div>
      <div style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 700, marginTop: 22, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Sent</div>
      <div style={{ fontSize: 42, fontWeight: 800, letterSpacing: '-0.04em', marginTop: 6, fontVariantNumeric: 'tabular-nums' }}>€{parseFloat(amount).toFixed(2)}</div>
      <div style={{ fontSize: 14, color: 'var(--text-soft)', marginTop: 4 }}>to {contact.name}</div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6, fontFamily: 'var(--font-mono)' }}>arc-tx-{Math.random().toString(36).slice(2, 10).toUpperCase()}</div>
      <div style={{ marginTop: 40, display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
        <Btn variant="primary" size="lg" fullWidth onClick={onDone}>Done</Btn>
        <Btn variant="ghost" size="md" fullWidth>Share receipt</Btn>
      </div>
    </div>
    <style>{`@keyframes popIn { from { transform: scale(0.3); opacity: 0; } to { transform: scale(1); opacity: 1; } }`}</style>
  </Screen>
);

Object.assign(window, { PayScreen });
