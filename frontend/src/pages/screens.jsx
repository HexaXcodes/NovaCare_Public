// Secondary screens — HUD-themed screening flow + role portals

function NCAppBar({ title, onBack, accent = ncPalette.cyan, id = 'NC-2491' }) {
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 10, background: ncPalette.bg,
      padding: '62px 16px 12px', display: 'flex', alignItems: 'center', gap: 12,
      borderBottom: `1.5px solid ${ncPalette.line2}`,
    }}>
      <button className="nc-icon-btn" onClick={onBack} aria-label="Back" style={{
        width: 40, height: 40, borderRadius: 2, border: `1.5px solid ${ncPalette.line2}`,
        background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', padding: 0, color: ncPalette.cyan,
      }}>
        <IconBack size={22} />
      </button>
      <div style={{ flex: 1, minWidth: 0 }}>
        <HUDLabel color={ncPalette.ink3} size={9}>SESSION · {id}</HUDLabel>
        <div style={{ fontWeight: 700, fontSize: 17, color: ncPalette.ink, letterSpacing: -0.2, marginTop: 2 }}>{title}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <StatusDot color={ncPalette.green} />
        <HUDLabel color={ncPalette.green} size={9}>LIVE</HUDLabel>
      </div>
    </div>
  );
}

function NCProgress({ step, total }) {
  return (
    <div style={{ padding: '12px 16px 14px', background: ncPalette.bg, borderBottom: `1.5px solid ${ncPalette.line}` }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <HUDLabel color={ncPalette.cyan} size={10}>STEP {String(step + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</HUDLabel>
        <HUDLabel color={ncPalette.ink3} size={10}>{Math.round(((step + 1) / total) * 100)}%</HUDLabel>
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        {[...Array(total)].map((_, i) => (
          <div key={i} style={{
            flex: 1, height: 6,
            background: i <= step ? ncPalette.cyan : ncPalette.line,
            boxShadow: i <= step ? `0 0 8px ${ncPalette.cyan}` : 'none',
            borderRadius: 0,
            transition: 'background .3s, box-shadow .3s',
          }} />
        ))}
      </div>
    </div>
  );
}

function NCChoice({ icon, label, sub, selected, onClick }) {
  return (
    <button className="nc-scan-host" onClick={onClick} style={{
      width: '100%', textAlign: 'left', padding: '16px 16px',
      background: selected ? 'rgba(34,211,238,0.08)' : ncPalette.surface,
      border: selected ? `1.5px solid ${ncPalette.cyan}` : `1.5px solid ${ncPalette.line2}`,
      borderRadius: 2, cursor: 'pointer',
      display: 'flex', alignItems: 'center', gap: 14,
      boxShadow: selected ? `4px 4px 0 0 ${ncPalette.blue}` : 'none',
      fontFamily: 'inherit', position: 'relative', overflow: 'hidden',
    }}>
      {selected && <CornerBracket pos="tl" color={ncPalette.cyan} />}
      {selected && <CornerBracket pos="br" color={ncPalette.cyan} />}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: ncPalette.ink }}>{label}</div>
        {sub && <div style={{ fontSize: 12.5, color: ncPalette.ink2, marginTop: 3 }}>{sub}</div>}
      </div>
      <div style={{
        width: 22, height: 22, borderRadius: 0,
        border: `1.5px solid ${selected ? ncPalette.cyan : ncPalette.line2}`,
        background: selected ? ncPalette.cyan : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        {selected && <IconCheck size={12} color="#000814" strokeWidth={3} />}
      </div>
    </button>
  );
}

// ───────────────────────────────────────────────
// Screening flow
// ───────────────────────────────────────────────

function ScreeningFlow({ onClose, t }) {
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState({ age: null, bp: null, sugar: null });
  const total = 4;

  const next = () => setStep(s => Math.min(s + 1, total - 1));
  const prev = () => step === 0 ? onClose() : setStep(s => s - 1);

  const risk = React.useMemo(() => {
    let score = 0;
    if (answers.age === '45-60') score += 2; if (answers.age === '60+') score += 3;
    if (answers.age === '30-45') score += 1;
    if (answers.bp === 'high') score += 3; if (answers.bp === 'sometimes') score += 1;
    if (answers.sugar === 'high') score += 3; if (answers.sugar === 'sometimes') score += 1;
    if (score >= 6) return { level: 'high', label: t('riskHigh'), color: ncPalette.red, pct: 82 };
    if (score >= 3) return { level: 'medium', label: t('riskMed'), color: ncPalette.amber, pct: 52 };
    return { level: 'low', label: t('riskLow'), color: ncPalette.green, pct: 24 };
  }, [answers, t]);

  const steps = [
    { title: t('q1Title'), sub: t('q1Sub'), key: 'age',
      options: [
        { val: '18-30', label: '18 – 30' },
        { val: '30-45', label: '30 – 45' },
        { val: '45-60', label: '45 – 60' },
        { val: '60+', label: '60+' },
      ] },
    { title: t('q2Title'), sub: t('q2Sub'), key: 'bp',
      options: [
        { val: 'normal', label: t('optNormal'), sub: t('optBPNormal') },
        { val: 'sometimes', label: t('optSometimes'), sub: t('optBPSometimes') },
        { val: 'high', label: t('optOften'), sub: t('optBPOften') },
        { val: 'unknown', label: t('optUnknown'), sub: t('optBPUnknown') },
      ] },
    { title: t('q3Title'), sub: t('q3Sub'), key: 'sugar',
      options: [
        { val: 'normal', label: t('optNormal'), sub: t('optSugarNormal') },
        { val: 'sometimes', label: t('optSometimes'), sub: t('optSugarSometimes') },
        { val: 'high', label: t('optOften'), sub: t('optSugarOften') },
        { val: 'unknown', label: t('optUnknown'), sub: t('optSugarUnknown') },
      ] },
  ];

  const showResult = step === 3;
  const current = steps[step];
  const canContinue = showResult ? true : !!answers[current.key];

  return (
    <div style={{
      position: 'absolute', inset: 0, background: ncPalette.bg, zIndex: 25,
      display: 'flex', flexDirection: 'column',
      animation: 'nc-slide-up .3s cubic-bezier(.2,.8,.2,1)',
    }}>
      <NCAppBar title={showResult ? t('riskScore') : t('screening')} onBack={prev} />
      {!showResult && <NCProgress step={step} total={total} />}

      <div style={{ flex: 1, overflowY: 'auto', padding: '18px 16px 22px' }}>
        {!showResult ? (
          <React.Fragment>
            <HUDLabel color={ncPalette.cyan} size={10}>QUERY</HUDLabel>
            <div style={{ fontSize: 24, fontWeight: 700, color: ncPalette.ink, lineHeight: 1.15, marginTop: 6, marginBottom: 6, letterSpacing: -0.4 }}>
              {current.title}
            </div>
            <div style={{ fontSize: 14, color: ncPalette.ink2, marginBottom: 18 }}>{current.sub}</div>
            <div style={{ display: 'grid', gap: 10 }}>
              {current.options.map(opt => (
                <NCChoice key={opt.val} label={opt.label} sub={opt.sub}
                  selected={answers[current.key] === opt.val}
                  onClick={() => setAnswers(a => ({ ...a, [current.key]: opt.val }))} />
              ))}
            </div>

            {/* Voice prompt */}
            <div style={{
              marginTop: 18, padding: '12px 14px',
              background: ncPalette.surface, border: `1.5px solid ${ncPalette.line2}`,
              display: 'flex', alignItems: 'center', gap: 12, position: 'relative',
            }}>
              <CornerBracket pos="tl" color={ncPalette.cyan} />
              <CornerBracket pos="br" color={ncPalette.cyan} />
              <div style={{
                width: 36, height: 36, background: ncPalette.cyan, color: '#000814',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 0 12px rgba(34,211,238,0.5)`,
              }}><IconMic size={18} /></div>
              <div style={{ flex: 1 }}>
                <HUDLabel color={ncPalette.cyan} size={9}>VOICE INPUT READY</HUDLabel>
                <div style={{ fontSize: 12.5, color: ncPalette.ink2, marginTop: 3 }}>{t('voiceHint')}</div>
              </div>
            </div>
          </React.Fragment>
        ) : (
          <ResultView risk={risk} t={t} />
        )}
      </div>

      <div style={{ padding: '12px 16px 22px', background: ncPalette.bg, borderTop: `1.5px solid ${ncPalette.line2}` }}>
        {!showResult ? (
          <HUDButton disabled={!canContinue} onClick={next} style={{ width: '100%' }}>
            {t('continue')} <IconArrowRight size={20} color="#000814" />
          </HUDButton>
        ) : (
          <HUDButton onClick={onClose} style={{ width: '100%' }}>{t('done')}</HUDButton>
        )}
      </div>
    </div>
  );
}

function ResultView({ risk, t }) {
  // Big numeric readout
  return (
    <div style={{ animation: 'nc-fade .4s ease' }}>
      <HUDLabel color={ncPalette.cyan} size={10}>DIAGNOSTIC OUTPUT · COMPLETE</HUDLabel>

      <div style={{
        marginTop: 12, position: 'relative',
        background: ncPalette.surface, border: `1.5px solid ${risk.color}`,
        padding: '20px 18px 18px', overflow: 'hidden',
        boxShadow: `4px 4px 0 0 ${risk.color}33`,
      }}>
        <GridBackdrop size={14} color={`${risk.color}15`} />
        <CornerBracket pos="tl" color={risk.color} />
        <CornerBracket pos="tr" color={risk.color} />
        <CornerBracket pos="bl" color={risk.color} />
        <CornerBracket pos="br" color={risk.color} />

        <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: 14 }}>
          <div>
            <HUDLabel color={ncPalette.ink3} size={9}>RISK SCORE</HUDLabel>
            <div className="mono" style={{
              fontSize: 64, fontWeight: 700, color: risk.color, lineHeight: 1,
              letterSpacing: -2, marginTop: 6,
              textShadow: `0 0 16px ${risk.color}88`,
            }}>{String(risk.pct).padStart(2, '0')}</div>
          </div>
          <div style={{ flex: 1, paddingBottom: 6 }}>
            <div style={{
              padding: '4px 8px', background: risk.color, color: '#000814',
              display: 'inline-block', fontSize: 12, fontWeight: 700,
              letterSpacing: 1, textTransform: 'uppercase', borderRadius: 0,
            }}>{risk.label}</div>
            <div style={{ fontSize: 13, color: ncPalette.ink2, marginTop: 8, lineHeight: 1.4 }}>
              {risk.level === 'high' ? t('riskHighDesc') : risk.level === 'medium' ? t('riskMedDesc') : t('riskLowDesc')}
            </div>
          </div>
        </div>

        {/* Telemetry bar */}
        <div style={{ position: 'relative', marginTop: 16, height: 8, background: ncPalette.bg, border: `1px solid ${ncPalette.line2}` }}>
          <div style={{
            height: '100%', width: `${risk.pct}%`, background: risk.color,
            boxShadow: `0 0 12px ${risk.color}`,
            transition: 'width 1s cubic-bezier(.2,.8,.2,1)',
          }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
          <HUDLabel color={ncPalette.ink3} size={9}>00</HUDLabel>
          <HUDLabel color={ncPalette.ink3} size={9}>100</HUDLabel>
        </div>
      </div>

      {/* Next steps */}
      <div style={{ marginTop: 22 }}>
        <HUDLabel color={ncPalette.cyan} size={10}>PROTOCOL · NEXT STEPS</HUDLabel>
        <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
          <NextStepRow num="01" icon={<IconCalendar size={18} />} title={t('step1Title')} sub={t('step1Sub')} />
          <NextStepRow num="02" icon={<IconStethoscope size={18} />} title={t('step2Title')} sub={t('step2Sub')} />
          <NextStepRow num="03" icon={<IconActivity size={18} />} title={t('step3Title')} sub={t('step3Sub')} />
        </div>
      </div>
    </div>
  );
}

function NextStepRow({ num, icon, title, sub }) {
  return (
    <div className="nc-row" style={{
      background: ncPalette.surface, border: `1.5px solid ${ncPalette.line2}`,
      padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12,
      position: 'relative', cursor: 'pointer',
    }}>
      <div className="mono" style={{ fontSize: 11, fontWeight: 700, color: ncPalette.cyan, width: 22 }}>{num}</div>
      <div style={{
        width: 36, height: 36, background: ncPalette.bg, border: `1px solid ${ncPalette.line2}`,
        color: ncPalette.cyan, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 14, color: ncPalette.ink }}>{title}</div>
        <div style={{ fontSize: 12, color: ncPalette.ink3, marginTop: 2 }}>{sub}</div>
      </div>
      <span className="nc-row-chev" style={{ color: ncPalette.ink3, display: 'inline-flex' }}>
        <IconChevronRight size={18} />
      </span>
    </div>
  );
}

// ───────────────────────────────────────────────
// Role portals
// ───────────────────────────────────────────────
function PortalScreen({ role, onClose, onStartScreening, t }) {
  const cfg = {
    patient: {
      title: t('rolePatient'), code: 'PTNT-01', name: 'PRIYA S.',
      cards: [
        { icon: <IconHeartPulse size={18} />, title: t('pCard1'), val: '128/82', unit: t('mmHg'), tag: t('normal'), tagColor: ncPalette.green },
        { icon: <IconDroplet size={18} />, title: t('pCard2'), val: '142', unit: 'mg/dL', tag: t('elevated'), tagColor: ncPalette.amber },
        { icon: <IconCalendar size={18} />, title: t('pCard3'), val: '03d', unit: t('withDr'), tag: t('upcoming'), tagColor: ncPalette.cyan },
      ],
    },
    asha: {
      title: t('roleAsha'), code: 'ASHA-04', name: 'SUNITA D.',
      cards: [
        { icon: <IconUsers size={18} />, title: t('aCard1'), val: '47', unit: t('villagers'), tag: t('thisWeek'), tagColor: ncPalette.cyan },
        { icon: <IconShield size={18} />, title: t('aCard2'), val: '12', unit: t('atRisk'), tag: t('followUp'), tagColor: ncPalette.amber },
        { icon: <IconActivity size={18} />, title: t('aCard3'), val: '08', unit: t('completed'), tag: t('today'), tagColor: ncPalette.green },
      ],
    },
    doctor: {
      title: t('roleDoctor'), code: 'DCTR-12', name: 'DR. MEHRA',
      cards: [
        { icon: <IconBell size={18} />, title: t('dCard1'), val: '06', unit: t('urgent'), tag: t('review'), tagColor: ncPalette.red },
        { icon: <IconStethoscope size={18} />, title: t('dCard2'), val: '23', unit: t('consults'), tag: t('today'), tagColor: ncPalette.cyan },
        { icon: <IconUsers size={18} />, title: t('dCard3'), val: '312', unit: t('patients'), tag: t('active'), tagColor: ncPalette.green },
      ],
    },
  }[role];

  return (
    <div style={{
      position: 'absolute', inset: 0, background: ncPalette.bg, zIndex: 20,
      display: 'flex', flexDirection: 'column',
      animation: 'nc-slide-up .3s cubic-bezier(.2,.8,.2,1)',
    }}>
      {/* Header */}
      <div style={{
        background: ncPalette.bg2, padding: '62px 16px 18px',
        borderBottom: `1.5px solid ${ncPalette.line2}`, position: 'relative', overflow: 'hidden',
      }}>
        <GridBackdrop size={20} />
        <ScanLine color={ncPalette.cyan} opacity={0.5} />
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <button className="nc-icon-btn" onClick={onClose} aria-label="Back" style={{
              width: 40, height: 40, borderRadius: 2,
              background: 'transparent', border: `1.5px solid ${ncPalette.line2}`,
              color: ncPalette.cyan, display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', padding: 0,
            }}>
              <IconBack size={22} />
            </button>
            <HUDLabel color={ncPalette.cyan} size={10}>{cfg.code} · AUTHENTICATED</HUDLabel>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
              <StatusDot color={ncPalette.green} />
              <HUDLabel color={ncPalette.green} size={9}>SYNC</HUDLabel>
            </div>
          </div>
          <div style={{ fontSize: 13, color: ncPalette.ink2 }}>{cfg.title}</div>
          <div className="mono" style={{ fontSize: 26, fontWeight: 700, color: ncPalette.ink, letterSpacing: -0.5, marginTop: 4 }}>
            {cfg.name}
          </div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '18px 16px 28px' }}>
        {/* Patient-only: live vitals telemetry panel (will read real data from backend) */}
        {role === 'patient' && (
          <div style={{ marginBottom: 22 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <HUDLabel color={ncPalette.cyan} size={10}>LIVE VITALS</HUDLabel>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <StatusDot color={ncPalette.green} />
                <HUDLabel color={ncPalette.green} size={9}>STREAMING</HUDLabel>
              </div>
            </div>
            <HeroPanel />
            <div style={{ marginTop: 12 }}>
              <StartScreeningButton onClick={onStartScreening}>{t('startScreening')}</StartScreeningButton>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 4 }}>
                <IconMic size={12} color={ncPalette.ink2} />
                <HUDLabel color={ncPalette.ink2} size={9.5}>{t('twoMinutes')}</HUDLabel>
              </div>
            </div>
          </div>
        )}

        <HUDLabel color={ncPalette.cyan} size={10}>TELEMETRY</HUDLabel>
        <div style={{ display: 'grid', gap: 10, marginTop: 10 }}>
          {cfg.cards.map((c, i) => (
            <div key={i} className="nc-tile" style={{
              background: ncPalette.surface, border: `1.5px solid ${ncPalette.line2}`,
              padding: '14px 14px', display: 'flex', alignItems: 'center', gap: 14, position: 'relative',
            }}>
              <CornerBracket pos="tl" color={c.tagColor} />
              <CornerBracket pos="br" color={c.tagColor} />
              <div style={{
                width: 40, height: 40, background: ncPalette.bg, border: `1px solid ${ncPalette.line2}`,
                color: c.tagColor, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{c.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <HUDLabel color={ncPalette.ink3} size={9}>{c.title}</HUDLabel>
                <div style={{ marginTop: 4, display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: ncPalette.ink, letterSpacing: -0.5 }}>{c.val}</div>
                  <div style={{ fontSize: 12, color: ncPalette.ink3 }}>{c.unit}</div>
                </div>
              </div>
              <div style={{
                fontSize: 10, fontWeight: 700, color: c.tagColor,
                border: `1px solid ${c.tagColor}`, padding: '4px 8px',
                letterSpacing: 1, textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace',
              }}>{c.tag}</div>
            </div>
          ))}
        </div>

        {/* Activity list */}
        <div style={{ marginTop: 22 }}>
          <HUDLabel color={ncPalette.cyan} size={10}>
            {role === 'doctor' ? t('priorityList') : role === 'asha' ? t('todayVisits') : t('myCarePlan')}
          </HUDLabel>
          <div style={{ background: ncPalette.surface, border: `1.5px solid ${ncPalette.line2}`, marginTop: 10 }}>
            {[0,1,2].map(i => (
              <div key={i} style={{
                padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12,
                borderBottom: i < 2 ? `1px dashed ${ncPalette.line}` : 'none',
              }}>
                <div className="mono" style={{
                  width: 36, height: 36, background: ncPalette.bg, border: `1.5px solid ${ncPalette.line2}`,
                  color: [ncPalette.amber, ncPalette.cyan, ncPalette.red][i],
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, flexShrink: 0,
                }}>{['RK','AS','MV'][i]}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: ncPalette.ink }}>
                    {['Ramesh K.', 'Anita S.', 'Mohan V.'][i]}
                  </div>
                  <div style={{ fontSize: 12, color: ncPalette.ink3, marginTop: 1 }}>
                    {role === 'doctor' ? [t('htn'), t('dmRisk'), t('htnDm')][i] :
                     role === 'asha' ? [t('visitFollowup'), t('visitScreen'), t('visitMeds')][i] :
                     [t('takeMed'), t('walk30'), t('checkBP')][i]}
                  </div>
                </div>
                <div className="mono" style={{
                  fontSize: 10, fontWeight: 700,
                  color: i === 0 && role === 'doctor' ? ncPalette.red :
                         role === 'asha' ? ncPalette.cyan : ncPalette.green,
                  border: `1px solid ${i === 0 && role === 'doctor' ? ncPalette.red :
                                       role === 'asha' ? ncPalette.cyan : ncPalette.green}`,
                  padding: '4px 8px', letterSpacing: 1, textTransform: 'uppercase',
                }}>
                  {role === 'doctor' ? [t('high'), t('medium'), t('high')][i] :
                   role === 'asha' ? ['10:30', '11:15', '14:00'][i] :
                   [t('done'), t('todo'), t('todo')][i]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────
// Sheets
// ───────────────────────────────────────────────
function LanguageSheet({ current, onPick, onClose, t }) {
  const langs = [
    { code: 'en', label: 'ENGLISH',   native: 'English' },
    { code: 'hi', label: 'HINDI',     native: 'हिन्दी' },
    { code: 'ta', label: 'TAMIL',     native: 'தமிழ்' },
    { code: 'kn', label: 'KANNADA',   native: 'ಕನ್ನಡ' },
    { code: 'ml', label: 'MALAYALAM', native: 'മലയാളം' },
  ];
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, background: 'rgba(2,5,15,0.7)',
      display: 'flex', alignItems: 'flex-end', zIndex: 30,
      animation: 'nc-fade .25s ease',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: ncPalette.bg2, width: '100%',
        border: `1.5px solid ${ncPalette.cyan}`, borderBottom: 'none',
        padding: '14px 16px 28px', position: 'relative',
        boxShadow: `0 -8px 32px rgba(34,211,238,0.2)`,
        animation: 'nc-slide-up .3s cubic-bezier(.2,.8,.2,1)',
      }}>
        <CornerBracket pos="tl" color={ncPalette.cyan} />
        <CornerBracket pos="tr" color={ncPalette.cyan} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <HUDLabel color={ncPalette.cyan} size={10}>{t('chooseLanguage')}</HUDLabel>
          <button onClick={onClose} style={{
            width: 28, height: 28, background: 'transparent', border: `1px solid ${ncPalette.line2}`,
            color: ncPalette.ink2, cursor: 'pointer', borderRadius: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <IconClose size={14} />
          </button>
        </div>
        <div style={{ display: 'grid', gap: 8 }}>
          {langs.map((l, i) => (
            <button key={l.code} onClick={() => { onPick(l.code); onClose(); }} style={{
              width: '100%', textAlign: 'left', padding: '14px 16px',
              background: current === l.code ? 'rgba(34,211,238,0.08)' : ncPalette.surface,
              border: current === l.code ? `1.5px solid ${ncPalette.cyan}` : `1.5px solid ${ncPalette.line2}`,
              borderRadius: 0, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 12, fontFamily: 'inherit',
            }}>
              <div className="mono" style={{ fontSize: 11, color: ncPalette.cyan, width: 28 }}>0{i+1}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: ncPalette.ink,
                  fontFamily: l.code === 'hi' ? '"Noto Sans Devanagari", inherit' :
                              l.code === 'ta' ? '"Noto Sans Tamil", inherit' :
                              l.code === 'kn' ? '"Noto Sans Kannada", inherit' :
                              l.code === 'ml' ? '"Noto Sans Malayalam", inherit' : 'inherit' }}>
                  {l.native}
                </div>
                <HUDLabel color={ncPalette.ink3} size={9}>{l.label}</HUDLabel>
              </div>
              {current === l.code && (
                <div style={{
                  width: 22, height: 22, background: ncPalette.cyan,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <IconCheck size={12} color="#000814" strokeWidth={3} />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function HelpSheet({ onClose, t }) {
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, background: 'rgba(2,5,15,0.7)',
      display: 'flex', alignItems: 'flex-end', zIndex: 30,
      animation: 'nc-fade .25s ease',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: ncPalette.bg2, width: '100%',
        border: `1.5px solid ${ncPalette.cyan}`, borderBottom: 'none',
        padding: '14px 16px 28px', position: 'relative',
        boxShadow: `0 -8px 32px rgba(34,211,238,0.2)`,
        animation: 'nc-slide-up .3s cubic-bezier(.2,.8,.2,1)',
      }}>
        <CornerBracket pos="tl" color={ncPalette.cyan} />
        <CornerBracket pos="tr" color={ncPalette.cyan} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <HUDLabel color={ncPalette.cyan} size={10}>SUPPORT</HUDLabel>
          <button onClick={onClose} style={{
            width: 28, height: 28, background: 'transparent', border: `1px solid ${ncPalette.line2}`,
            color: ncPalette.ink2, cursor: 'pointer', borderRadius: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <IconClose size={14} />
          </button>
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, color: ncPalette.ink, letterSpacing: -0.4 }}>{t('needHelp')}</div>
        <div style={{ fontSize: 13, color: ncPalette.ink2, marginTop: 6, marginBottom: 16 }}>{t('helpSub')}</div>
        <div style={{ display: 'grid', gap: 8 }}>
          <NextStepRow num="01" icon={<IconMic size={18} />} title={t('helpVoice')} sub={t('helpVoiceSub')} />
          <NextStepRow num="02" icon={<IconUsers size={18} />} title={t('helpAsha')} sub={t('helpAshaSub')} />
          <NextStepRow num="03" icon={<IconHelp size={18} />} title={t('helpFaq')} sub={t('helpFaqSub')} />
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  NCAppBar, NCProgress, NCChoice, NextStepRow,
  ScreeningFlow, PortalScreen, LanguageSheet, HelpSheet,
});
