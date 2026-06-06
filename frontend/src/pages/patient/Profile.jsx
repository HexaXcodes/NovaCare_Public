import { useOutletContext } from 'react-router-dom'
import Skeleton from '../../components/ui/Skeleton'

export default function Profile() {
  const { patient, loading } = useOutletContext()

  return (
    <div className="px-4 py-6 space-y-5">
      {/* Page Title */}
      <div>
        <h1 className="text-xl font-bold text-hud-ink flex items-center gap-2 uppercase tracking-widest">
          Profile Telemetry
        </h1>
        <p className="text-hud-ink3 text-xs mt-1 uppercase tracking-wider">
          Manage personal information & biometrics
        </p>
      </div>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-28 w-full bg-hud-surface" />
          <Skeleton className="h-44 w-full bg-hud-surface" />
        </div>
      ) : patient ? (
        <div className="space-y-5">
          {/* Identity HUD Card */}
          <div className="bg-[#0f162b] border border-hud-line/80 p-5 relative">
            <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-hud-cyan" />
            <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-hud-cyan" />
            
            <h2 className="text-[10px] text-hud-cyan font-black tracking-widest uppercase mb-3 select-none">
              [ IDENTITY CORE REGISTER ]
            </h2>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between border-b border-hud-line/40 pb-2">
                <span className="text-hud-ink3">NAME:</span>
                <span className="text-hud-ink font-bold uppercase">{patient.name}</span>
              </div>
              <div className="flex justify-between border-b border-hud-line/40 pb-2">
                <span className="text-hud-ink3">ABHA ID:</span>
                <span className="text-hud-ink font-bold tracking-wider">{patient.abha_id || '91-8834-1100-22'}</span>
              </div>
              <div className="flex justify-between border-b border-hud-line/40 pb-2">
                <span className="text-hud-ink3">PHONE NODE:</span>
                <span className="text-hud-ink font-bold">{patient.phone_hash ? `HASH::${patient.phone_hash.substring(0, 8)}` : 'XXXXXXXX90'}</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-hud-ink3">ACCESS ROLE:</span>
                <span className="text-hud-cyan font-bold tracking-widest uppercase">[ PATIENT_SECURE ]</span>
              </div>
            </div>
          </div>

          {/* Biometrics HUD Card */}
          <div className="bg-[#0f162b] border border-hud-line/80 p-5 relative">
            <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-hud-cyan" />
            <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-hud-cyan" />

            <h2 className="text-[10px] text-hud-cyan font-black tracking-widest uppercase mb-3 select-none">
              [ BIOMETRIC RECORDED TELEMETRY ]
            </h2>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[#050814] border border-hud-line/40 p-3 relative">
                <span className="text-hud-ink3 text-[9px] uppercase tracking-wider block">AGE</span>
                <span className="text-lg font-black text-hud-ink block mt-1">{patient.age}</span>
                <span className="text-[9px] text-hud-ink3 block mt-0.5">YEARS</span>
              </div>
              <div className="bg-[#050814] border border-hud-line/40 p-3 relative">
                <span className="text-hud-ink3 text-[9px] uppercase tracking-wider block">WAIST MEASURE</span>
                <span className="text-lg font-black text-hud-ink block mt-1">{patient.waist_cm || '—'}</span>
                <span className="text-[9px] text-hud-ink3 block mt-0.5">CENTIMETERS</span>
              </div>
              <div className="bg-[#050814] border border-hud-line/40 p-3 relative">
                <span className="text-hud-ink3 text-[9px] uppercase tracking-wider block">FAMILY DIABETES RISK</span>
                <span className={`text-sm font-black block mt-2 ${patient.family_history ? 'text-tier-amber' : 'text-tier-green'}`}>
                  {patient.family_history ? 'PRESENT (HIGH)' : 'NEGATIVE'}
                </span>
              </div>
              <div className="bg-[#050814] border border-hud-line/40 p-3 relative">
                <span className="text-hud-ink3 text-[9px] uppercase tracking-wider block">VILLAGE NODE</span>
                <span className="text-sm font-black text-hud-ink block mt-2 uppercase">{patient.village_code || 'AW-DEFAULT'}</span>
              </div>
            </div>

            <div className="mt-4 bg-hud-cyan/5 border border-hud-cyan/20 p-3 text-[10px] text-hud-muted tracking-wide leading-relaxed font-mono uppercase">
              [NOTICE] Biometrics are logged and calculated during your community screenings by registered ASHA workers. Telemetry values are write-protected.
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#0f162b] border border-hud-line/80 p-8 text-center text-hud-ink3">
          <p className="font-semibold text-hud-ink uppercase tracking-wider">No telemetry profile detected</p>
          <p className="text-xs mt-1.5 uppercase font-mono">Please authenticate or sync with an ASHA node</p>
        </div>
      )}
    </div>
  )
}
