import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation, useNavigate, useOutletContext } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { getPatient } from '../../api/patients'
import PatientHeader from './PatientHeader'
import Skeleton from '../ui/Skeleton'

export default function PatientLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { user, logout } = useAuth()
  const { toast } = useToast()
  const location = useLocation()
  const navigate = useNavigate()

  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(true)

  const patientId = user?.patient_id

  useEffect(() => {
    if (!patientId) {
      setLoading(false)
      return
    }
    getPatient(patientId)
      .then(res => setPatient(res.data))
      .catch(() => toast('Failed to retrieve patient profile telemetry', 'error'))
      .finally(() => setLoading(false))
  }, [patientId])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  // Close drawer on path transitions
  const closeDrawer = () => setDrawerOpen(false)

  // Drawer menu items specs
  const navItems = [
    { path: '/patient', label: 'Dashboard' },
    { path: '/patient/profile', label: 'Profile' },
    { path: '/patient/checkups', label: 'Upcoming Checkups' },
    { path: '/patient/medications', label: 'Medications' },
    { path: '/patient/diet', label: 'Dietary Advice' },
    { path: '/patient/history', label: 'Screening History' },
    { path: '/patient/family', label: 'Family Health' },
    { path: '/patient/settings', label: 'Settings' },
  ]

  const isPathActive = (path) => {
    if (path === '/patient') {
      return location.pathname === '/patient'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#050814] text-[#E6F0FF] relative font-mono select-none">
      {/* Moving background scanline effect */}
      <div className="scan-line z-50" />
      
      {/* Background Cyber Grid */}
      <div className="hud-grid absolute inset-0 opacity-25 pointer-events-none z-0" />

      {/* Drawer Overlay (Darken + Blur background) - Universal (Mobile + Desktop) */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs z-40 transition-opacity duration-300 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeDrawer}
      />

      {/* Slide-out Left Drawer - Floating and Universally toggleable on all screen sizes */}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-[310px] h-screen bg-[#0A0F1E] border-r-2 border-hud-line z-50 flex flex-col justify-between transition-transform duration-300 ease-out shadow-[10px_0_30px_rgba(0,0,0,0.8)] ${
          drawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Decorative corner indicators inside drawer */}
        <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-hud-cyan opacity-40 pointer-events-none" />
        <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-hud-cyan opacity-40 pointer-events-none" />

        {/* TOP: Patient Profile Card */}
        <div className="p-5 border-b border-hud-line bg-[#0F162B]/60 relative">
          {/* Drawer Close Button - Universally visible */}
          <button
            onClick={closeDrawer}
            className="absolute top-3 right-3 text-hud-muted hover:text-hud-cyan font-bold transition-colors w-6 h-6 border border-hud-dim flex items-center justify-center text-xs rounded-none"
          >
            ✕
          </button>

          <div className="flex items-center gap-3.5 mt-2">
            {/* Circular HUD Avatar */}
            <div className="w-12 h-12 rounded-full border-2 border-hud-cyan flex items-center justify-center bg-[#050814] relative shrink-0 shadow-glow select-none">
              <span className="absolute inset-0.5 rounded-full border border-hud-cyan/30 animate-pulse" />
              <span className="text-hud-cyan text-lg font-black tracking-normal">
                {patient?.name ? patient.name.charAt(0).toUpperCase() : 'P'}
              </span>
            </div>

            {/* Profile Info */}
            <div className="min-w-0 flex-1">
              {loading ? (
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-32 bg-hud-surface2" />
                  <Skeleton className="h-3 w-24 bg-hud-surface2" />
                </div>
              ) : (
                <>
                  <h3 className="font-bold text-hud-ink text-sm truncate uppercase tracking-wider">
                    {patient?.name || user?.name || 'Nova Patient'}
                  </h3>
                  <p className="text-[9px] text-hud-ink3 mt-0.5 tracking-widest truncate font-semibold">
                    ID: {patientId?.substring(0, 12).toUpperCase() || 'AW-PT-NEW-NODE'}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Health Badge (Moderate Risk Amber styling) */}
          <div className="mt-4 border border-tier-amber/35 bg-tier-amber/5 px-3 py-2 flex items-center gap-2.5 relative select-none">
            <span className="absolute top-0 left-0 w-1.5 h-1.5 bg-tier-amber/50" />
            <span className="absolute bottom-0 right-0 w-1.5 h-1.5 bg-tier-amber/50" />
            
            {/* Square Pulsing amber status dot */}
            <span className="w-2.5 h-2.5 bg-tier-amber border border-tier-amber shadow-[0_0_6px_#FCD34D] animate-blink" />
            
            <div className="font-mono leading-none">
              <div className="text-[10px] text-tier-amber font-black tracking-widest uppercase">
                HEALTH SCORE: 72/100
              </div>
              <div className="text-[8px] text-hud-muted tracking-widest mt-0.5 uppercase">
                MODERATE RISK ASSESSMENT
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE: Scrollable Nav Items */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5 scrollbar-thin">
          {navItems.map(item => {
            const active = isPathActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeDrawer}
                className={`flex items-center gap-3 px-4 py-2.5 border transition-all text-xs tracking-wider uppercase font-semibold relative select-none ${
                  active
                    ? 'border-hud-cyan text-hud-cyan bg-hud-cyan/10 shadow-glow font-bold translate-x-1'
                    : 'border-transparent text-hud-muted hover:border-hud-line hover:text-hud-ink hover:translate-x-0.5'
                }`}
              >
                {active && <span className="absolute left-0 top-0 bottom-0 w-1 bg-hud-cyan shadow-glow" />}
                <span>{item.label}</span>
              </Link>
            )
          })}

          <div className="py-2 border-t border-hud-line/40 my-3" />

          {/* Special Digital Health Card inside drawer */}
          <Link
            to="/patient/health-card"
            onClick={closeDrawer}
            className={`block border-2 relative overflow-hidden group transition-all duration-300 p-3 bg-[#0F162B]/85 ${
              isPathActive('/patient/health-card')
                ? 'border-hud-cyan shadow-glow bg-[#0F162B]'
                : 'border-hud-cyan/40 hover:border-hud-cyan hover:shadow-glow'
            }`}
          >
            {/* Corner brackets */}
            <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-hud-cyan group-hover:border-hud-cyanB" />
            <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-hud-cyan group-hover:border-hud-cyanB" />
            <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-hud-cyan group-hover:border-hud-cyanB" />
            <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-hud-cyan group-hover:border-hud-cyanB" />

            {/* Glowing Scanline Animation on Hover */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.05)_1px,transparent_1px)] bg-[size:100%_4px] opacity-20 pointer-events-none" />
            <div className="absolute left-0 right-0 top-0 h-0.5 bg-hud-cyan/50 shadow-glow group-hover:animate-scan z-10 pointer-events-none" />

            <div className="flex items-center gap-3">
              {/* QR Preview Mini Screen */}
              <div className="w-12 h-12 bg-[#050814] border border-hud-cyan/40 flex items-center justify-center shrink-0 p-1 group-hover:border-hud-cyan relative">
                {/* Cyber grid backdrop */}
                <div className="absolute inset-0 bg-[#22D3EE]/5 pointer-events-none" />
                <svg viewBox="0 0 100 100" className="w-full h-full text-hud-cyan opacity-80 group-hover:opacity-100 transition-opacity">
                  <path d="M10,10 H30 V30 H10 Z M70,10 H90 V30 H70 Z M10,70 H30 V90 H10 Z" fill="currentColor" />
                  <path d="M15,15 H25 V25 H15 Z M75,15 H85 V25 H75 Z M15,75 H25 V85 H15 Z" fill="#050814" />
                  <path d="M40,10 H60 V20 H40 Z M40,30 H50 V50 H40 Z M10,40 H30 V50 H10 Z M60,40 H90 V60 H60 Z M70,70 H90 V90 H70 Z" fill="currentColor" />
                  <circle cx="50" cy="50" r="8" fill="currentColor" />
                </svg>
              </div>

              <div className="min-w-0 flex-1">
                <span className="mono text-[8px] text-hud-cyan font-black tracking-widest block mb-0.5">
                  SECURE DIGITAL SHIELD
                </span>
                <h4 className="font-bold text-hud-ink text-xs uppercase tracking-wider leading-none">
                  Digital Health Card
                </h4>
                <p className="text-[9px] text-hud-ink3 mt-1.5 truncate tracking-widest font-mono">
                  {patient?.abha_id || 'ABHA: 91-8834-1100-22'}
                </p>
              </div>

              <span className="text-hud-cyan text-[10px] font-black select-none shrink-0 group-hover:translate-x-0.5 transition-transform">
                &gt;&gt;
              </span>
            </div>
          </Link>
        </nav>

        {/* BOTTOM: Exit Gateway */}
        <div className="p-4 border-t border-hud-line bg-[#050814]/40">
          <button
            onClick={handleLogout}
            className="w-full border border-tier-red/70 text-tier-red font-mono text-xs px-3 py-3 hover:bg-tier-red hover:text-white transition-all tracking-widest font-bold uppercase flex items-center justify-center gap-2 relative shadow-none hover:shadow-brutal-r rounded-none"
          >
            <span className="absolute top-0 left-0 w-1 h-1 bg-tier-red/30" />
            <span className="absolute bottom-0 right-0 w-1 h-1 bg-tier-red/30" />
            <span>EXIT CLOUD SYSTEM</span>
          </button>
        </div>
      </aside>

      {/* RIGHT COLUMN: Fixed top header, scrollable content area (universally centered) */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative z-10">
        {/* Fixed Top Header */}
        <PatientHeader onMenuClick={() => setDrawerOpen(true)} />

        {/* Scrollable Viewport (Outlet views: Dashboard / Subpages) */}
        <main className="flex-1 overflow-y-auto pb-24 relative max-w-5xl mx-auto w-full px-4 scrollbar-thin">
          <Outlet context={{ patient, loading, setPatient }} />
        </main>
      </div>
    </div>
  )
}
