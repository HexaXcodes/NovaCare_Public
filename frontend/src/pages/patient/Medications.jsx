import { useState } from 'react'

export default function Medications() {
  const [scanning, setScanning] = useState(false)
  const [rxList, setRxList] = useState([])

  const triggerScanSimulate = () => {
    setScanning(true)
    setTimeout(() => {
      setScanning(false)
      const mockRx = {
        id: Date.now(),
        name: 'Metformin 500mg',
        schedule: '1-0-1 (Breakfast & Dinner)',
        doctor: 'Dr. S. Nair (PHC Primary)',
        refills: '3 remaining',
      }
      setRxList([...rxList, mockRx])
    }, 2000)
  }

  return (
    <div className="px-4 py-6 space-y-5">
      {/* Title */}
      <div>
        <h1 className="text-xl font-bold text-hud-ink flex items-center gap-2 uppercase tracking-widest">
          Active Medications
        </h1>
        <p className="text-hud-ink3 text-xs mt-1 uppercase tracking-wider">
          Manage and track prescription schedules
        </p>
      </div>

      {/* Primary HUD Container */}
      <div className="bg-[#0f162b] border border-hud-line/80 p-5 relative overflow-hidden">
        {/* Corner Brackets */}
        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-hud-cyan" />
        <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-hud-cyan" />

        <h2 className="text-[10px] text-hud-cyan font-black tracking-widest uppercase mb-4 select-none">
          [ ACTIVE PRESCRIPTION LOG ]
        </h2>

        {rxList.length === 0 ? (
          <div className="text-center py-6 space-y-3">
            <div>
              <p className="font-bold text-hud-ink text-sm uppercase tracking-wider">
                No medications added yet
              </p>
              <p className="text-[11px] text-hud-ink3 mt-1.5 leading-relaxed font-mono uppercase">
                Scan prescriptions or add medications
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3 mb-6">
            {rxList.map(rx => (
              <div key={rx.id} className="bg-[#050814] border border-hud-line/40 p-4 relative">
                {/* corners */}
                <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-hud-cyan" />
                <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-hud-cyan" />

                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-hud-cyan text-xs uppercase tracking-wider">
                      {rx.name}
                    </h3>
                    <p className="text-[10px] text-hud-ink mt-1.5 font-mono uppercase">
                      Schedule: <span className="font-bold text-hud-ink">{rx.schedule}</span>
                    </p>
                    <p className="text-[9px] text-hud-ink3 mt-0.5 font-mono uppercase">
                      Provider: {rx.doctor}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="mono text-[8px] bg-hud-cyan/15 text-hud-cyan px-2 py-0.5 border border-hud-cyan/30 tracking-widest uppercase font-bold">
                      {rx.refills}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-hud-line/30 flex justify-end">
                  <button
                    onClick={() => setRxList(rxList.filter(item => item.id !== rx.id))}
                    className="border border-tier-red text-tier-red font-mono text-[8px] px-2 py-0.5 hover:bg-tier-red hover:text-white transition-all tracking-widest uppercase font-bold"
                  >
                    Delete Entry
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Dynamic Prescription Scanner Module */}
        <div className="border border-dashed border-hud-cyan/40 bg-[#050814]/75 p-5 relative text-center">
          {scanning ? (
            <div className="py-6 space-y-4">
              {/* Pulsing radar scanner box */}
              <div className="w-16 h-16 border-2 border-hud-cyan mx-auto relative overflow-hidden animate-pulse">
                <div className="absolute inset-0 bg-hud-cyan/5 pointer-events-none" />
                {/* Laser scan line overlay */}
                <div className="absolute left-0 right-0 top-0 h-1 bg-hud-cyan shadow-glow animate-scan z-10" />
              </div>
              <div>
                <p className="font-bold text-hud-cyan text-xs uppercase tracking-widest animate-blink">
                  PARSING PRESCRIPTION SCHEMATICS...
                </p>
                <p className="text-[9px] text-hud-ink3 mt-1 font-mono uppercase">
                  Initializing telemetry optical parser node
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 border border-hud-dim mx-auto flex items-center justify-center relative">
                <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-hud-cyan" />
                <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-hud-cyan" />
                <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-hud-cyan" />
                <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-hud-cyan" />
                <span className="text-sm text-hud-cyan font-bold tracking-widest select-none uppercase">SCAN</span>
              </div>
              <div>
                <p className="font-bold text-hud-ink text-xs uppercase tracking-wider leading-none">
                  Rx Optical Telemetry Scanner
                </p>
                <p className="text-[9px] text-hud-ink3 mt-1.5 font-mono leading-relaxed uppercase">
                  Position script inside borders for on-device AI transcription and drug schedule lookup.
                </p>
              </div>
              <button
                onClick={triggerScanSimulate}
                className="w-full border border-hud-cyan text-hud-cyan font-mono text-[10px] py-2 hover:bg-hud-cyan/15 hover:shadow-glow transition-all tracking-widest font-bold uppercase rounded-none bg-transparent"
              >
                [ CAPTURE SCRIPT TELEMETRY ]
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
