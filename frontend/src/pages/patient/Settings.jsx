import { useState } from 'react'
import { useLang } from '../../context/LanguageContext'

export default function Settings() {
  const { lang, changeLang, LANGS } = useLang()

  const [toggles, setToggles] = useState({
    notifications: true,
    tts: true,
    hudAnimations: true,
    compactMode: false,
  })

  const toggleVal = (key) => {
    setToggles({ ...toggles, [key]: !toggles[key] })
  }

  return (
    <div className="px-4 py-6 space-y-5">
      {/* Title */}
      <div>
        <h1 className="text-xl font-bold text-hud-ink flex items-center gap-2 uppercase tracking-widest">
          Portal Settings
        </h1>
        <p className="text-hud-ink3 text-xs mt-1 uppercase tracking-wider">
          Language, notifications and preferences
        </p>
      </div>

      {/* Primary Toggles HUD Container */}
      <div className="bg-[#0f162b] border border-hud-line/80 p-5 relative">
        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-hud-cyan" />
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-hud-cyan" />

        <h2 className="text-[10px] text-hud-cyan font-black tracking-widest uppercase mb-4 select-none">
          [ CORE NODE PREFERENCES ]
        </h2>

        <div className="space-y-4 text-xs font-mono">
          {/* Language Preference */}
          <div className="flex justify-between items-center border-b border-hud-line/45 pb-3">
            <div>
              <span className="font-bold text-hud-ink block uppercase">Node Language Interface</span>
              <span className="text-[9.5px] text-hud-ink3 block mt-0.5 uppercase">Select primary dialect</span>
            </div>
            <select
              value={lang}
              onChange={e => changeLang(e.target.value)}
              className="bg-[#050814] border border-hud-dim text-hud-cyan font-mono text-[10px] px-3 py-1.5 focus:outline-none focus:border-hud-cyan cursor-pointer rounded-none"
            >
              {Object.entries(LANGS).map(([v, lbl]) => (
                <option key={v} value={v} className="bg-hud-panel">{lbl}</option>
              ))}
            </select>
          </div>

          {/* SMS / Notifications toggle */}
          <div className="flex justify-between items-center border-b border-hud-line/45 pb-3">
            <div>
              <span className="font-bold text-hud-ink block uppercase">Cloud SMS Advisories</span>
              <span className="text-[9.5px] text-hud-ink3 block mt-0.5 uppercase">Weekly diet & follow-up text triggers</span>
            </div>
            <button
              onClick={() => toggleVal('notifications')}
              className={`border font-mono text-[9px] font-black px-3 py-1.5 tracking-widest transition-all rounded-none uppercase select-none ${
                toggles.notifications
                  ? 'border-hud-cyan text-hud-cyan bg-hud-cyan/10 shadow-glow'
                  : 'border-hud-dim text-hud-muted bg-transparent'
              }`}
            >
              {toggles.notifications ? 'ACTIVE' : 'MUTED'}
            </button>
          </div>

          {/* TTS auto trigger */}
          <div className="flex justify-between items-center border-b border-hud-line/45 pb-3">
            <div>
              <span className="font-bold text-hud-ink block uppercase">Audio TTS Voiceovers</span>
              <span className="text-[9.5px] text-hud-ink3 block mt-0.5 uppercase">Synthesize text base64 directly on-load</span>
            </div>
            <button
              onClick={() => toggleVal('tts')}
              className={`border font-mono text-[9px] font-black px-3 py-1.5 tracking-widest transition-all rounded-none uppercase select-none ${
                toggles.tts
                  ? 'border-hud-cyan text-hud-cyan bg-hud-cyan/10 shadow-glow'
                  : 'border-hud-dim text-hud-muted bg-transparent'
              }`}
            >
              {toggles.tts ? 'ENABLED' : 'DISABLED'}
            </button>
          </div>

          {/* CRT / Scanlines animation toggle */}
          <div className="flex justify-between items-center">
            <div>
              <span className="font-bold text-hud-ink block uppercase">Cybernetic Animations</span>
              <span className="text-[9.5px] text-hud-ink3 block mt-0.5 uppercase">Laser sweeps and flashing status overlays</span>
            </div>
            <button
              onClick={() => toggleVal('hudAnimations')}
              className={`border font-mono text-[9px] font-black px-3 py-1.5 tracking-widest transition-all rounded-none uppercase select-none ${
                toggles.hudAnimations
                  ? 'border-hud-cyan text-hud-cyan bg-hud-cyan/10 shadow-glow'
                  : 'border-hud-dim text-hud-muted bg-transparent'
              }`}
            >
              {toggles.hudAnimations ? 'ACTIVE' : 'DEACTIVATED'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
