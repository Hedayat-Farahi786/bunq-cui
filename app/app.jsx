/* Main app */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#0080ff",
  "density": "comfortable",
  "startScreen": "home"
}/*EDITMODE-END*/;

const App = () => {
  const [values, setValue] = useTweaks(TWEAK_DEFAULTS);
  const [screen, setScreen] = useState(values.startScreen || 'home');
  const [hideBalance, setHideBalance] = useState(false);

  // Keyboard shortcuts 1-5 → screens
  useEffect(() => {
    const keys = { '1': 'home', '2': 'cards', '3': 'pay', '4': 'activity', '5': 'profile' };
    const h = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (keys[e.key]) setScreen(keys[e.key]);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  // Sync accent CSS var
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', values.accent);
    document.documentElement.style.setProperty('--blue', values.accent);
  }, [values.accent]);

  const go = (s) => setScreen(s);

  const screens = {
    home: <HomeScreen go={go} hideBalance={hideBalance} setHideBalance={setHideBalance} accent={values.accent} />,
    cards: <CardsScreen go={go} hideBalance={hideBalance} />,
    pay: <PayScreen go={go} hideBalance={hideBalance} />,
    activity: <ActivityScreen go={go} hideBalance={hideBalance} />,
    profile: <ProfileScreen go={go} hideBalance={hideBalance} setHideBalance={setHideBalance} accent={values.accent} />,
  };

  return (
    <>
      <IOSDevice width={402} height={874} dark={true}>
        <div style={{ position: 'relative', height: '100%', background: '#000' }}>
          {/* animated screen */}
          <div key={screen} style={{ height: '100%' }}>
            {screens[screen]}
          </div>
          <BottomNav active={screen} onChange={setScreen} />
        </div>
      </IOSDevice>

      <TweaksPanel>
        <TweakSection title="Brand">
          <TweakColor label="Accent color" value={values.accent} onChange={v => setValue('accent', v)} />
        </TweakSection>
        <TweakSection title="View">
          <TweakToggle label="Hide balances" value={hideBalance} onChange={setHideBalance} />
          <TweakSelect label="Start screen" value={values.startScreen}
            options={[
              { value: 'home', label: 'Home' },
              { value: 'cards', label: 'Cards' },
              { value: 'pay', label: 'Pay' },
              { value: 'activity', label: 'Activity' },
              { value: 'profile', label: 'Profile' },
            ]}
            onChange={v => setValue('startScreen', v)}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
