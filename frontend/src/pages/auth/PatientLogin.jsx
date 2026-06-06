import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { patientRequestOtp, patientVerifyOtp } from '../../api/auth'
import { updatePatient } from '../../api/patients'
import Button from '../../components/ui/Button'

export default function PatientLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { toast } = useToast()
  const [step, setStep] = useState(1)
  const [phone, setPhone] = useState('')
  const [otpInput, setOtpInput] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [otpError, setOtpError] = useState('')
  const [loading, setLoading] = useState(false)
  const [countdown, setCountdown] = useState(0)
  const [devOtp, setDevOtp] = useState('')
  const [showGluModal, setShowGluModal] = useState(false)
  const [gluInput, setGluInput] = useState('')
  const [gluSaving, setGluSaving] = useState(false)
  const [pendingPatientId, setPendingPatientId] = useState(null)
  const timerRef = useRef(null)
  const otpRef = useRef(null)

  useEffect(() => {
    if (countdown > 0) {
      timerRef.current = setTimeout(() => setCountdown(c => c - 1), 1000)
    }
    return () => clearTimeout(timerRef.current)
  }, [countdown])

  const requestOtp = async (cleanedPhone) => {
    const res = await patientRequestOtp(cleanedPhone)
    const data = res.data
    if (data?.dev_otp) setDevOtp(data.dev_otp)
  }

  const handlePhoneSubmit = async (e) => {
    e.preventDefault()
    const cleaned = phone.replace(/\D/g, '')
    if (cleaned.length < 10) { setPhoneError('10-digit number required'); return }
    setPhoneError('')
    setLoading(true)
    try {
      await requestOtp(cleaned)
      toast('OTP transmitted', 'success')
      setStep(2)
      setCountdown(60)
      setTimeout(() => otpRef.current?.focus(), 100)
    } catch (err) {
      const msg = err.response?.data?.error || 'Transmission failed'
      toast(msg, 'error')
      setPhoneError(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    const code = otpInput.trim()
    if (code.length !== 6) { setOtpError('Enter the 6-digit code'); return }
    const cleaned = phone.replace(/\D/g, '')
    setOtpError('')
    setLoading(true)
    try {
      const res = await patientVerifyOtp(cleaned, code)
      const { access_token, patient_id, name } = res.data
      login(access_token, 'patient', { patient_id, name, phone: cleaned })
      toast('IDENTITY VERIFIED', 'success')
      setPendingPatientId(patient_id)
      setShowGluModal(true)
    } catch (err) {
      const msg = err.response?.data?.error || 'Verification failed'
      toast(msg, 'error')
      setOtpError(msg)
      setOtpInput('')
      otpRef.current?.focus()
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    const cleaned = phone.replace(/\D/g, '')
    setLoading(true)
    try {
      await requestOtp(cleaned)
      toast('OTP retransmitted', 'success')
      setCountdown(60)
      setOtpInput('')
      otpRef.current?.focus()
    } catch {
      toast('Retransmit failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleGluSave = async () => {
    const val = parseInt(gluInput, 10)
    if (isNaN(val) || val < 50 || val > 600) { toast('Enter a valid blood sugar value (50–600)', 'error'); return }
    setGluSaving(true)
    try {
      if (pendingPatientId) await updatePatient(pendingPatientId, { last_glucose: val })
    } catch { /* non-critical — continue anyway */ }
    setGluSaving(false)
    setShowGluModal(false)
    navigate('/patient')
  }

  const handleGluSkip = () => {
    setShowGluModal(false)
    navigate('/patient')
  }

  return (
    <>
    <div className="min-h-screen bg-hud-bg hud-grid flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-hud-cyan/5 blur-3xl pointer-events-none" />
      <div className="scan-line" />

      <div className="w-full max-w-md relative z-10">
        {/* Step bar */}
        <div className="flex mb-0">
          <div className={`flex-1 h-1 ${step >= 1 ? 'bg-hud-cyan' : 'bg-hud-dim'}`} style={step >= 1 ? { boxShadow: '0 0 8px #22D3EE' } : {}} />
          <div className="w-1" />
          <div className={`flex-1 h-1 ${step >= 2 ? 'bg-hud-cyan' : 'bg-hud-dim'}`} style={step >= 2 ? { boxShadow: '0 0 8px #22D3EE' } : {}} />
        </div>

        <div className="border border-hud-line2/40 bg-hud-surface px-4 py-2 flex items-center justify-between">
          <span className="font-mono text-xs text-hud-muted tracking-widest uppercase">
            PT-ACCESS // STEP {step}/2 — {step === 1 ? 'PHONE VERIFY' : 'OTP CONFIRM'}
          </span>
          <span className="status-dot bg-hud-cyan" />
        </div>

        <div className="hud-panel p-8 space-y-6" style={{ boxShadow: '4px 4px 0 0 #2563EB' }}>
          <span className="hud-bracket-tr" />
          <span className="hud-bracket-bl" />

          <div className="space-y-1">
            <p className="font-mono text-xs text-hud-ink3 tracking-widest">MODULE: PATIENT PORTAL</p>
            <h1 className="font-mono font-black text-2xl text-hud-cyan tracking-wide uppercase">
              {step === 1 ? 'Phone Verify' : 'Enter OTP'}
            </h1>
            <p className="font-mono text-xs text-hud-muted">
              {step === 1 ? 'TRANSMIT NUMBER FOR OTP' : `CODE SENT TO ${phone.replace(/\d(?=\d{4})/g, '*')}`}
            </p>
          </div>

          {step === 1 ? (
            <form onSubmit={handlePhoneSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="block font-mono text-xs uppercase tracking-widest text-hud-muted">Mobile Number</label>
                <input
                  type="tel"
                  placeholder="10-digit number"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  maxLength={13}
                  autoComplete="tel"
                  className={`w-full px-4 py-3 bg-hud-panel border-2 text-hud-text font-mono text-sm
                    focus:outline-none focus:border-hud-cyan transition-all placeholder:text-hud-dim
                    ${phoneError ? 'border-tier-red' : 'border-hud-dim'}`}
                />
                {phoneError && <p className="font-mono text-xs text-tier-red uppercase">{phoneError}</p>}
              </div>
              <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
                TRANSMIT OTP
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-5">
              {devOtp && (
                <div className="border border-hud-cyan/40 bg-hud-cyan/5 px-4 py-3 flex items-center justify-between">
                  <span className="font-mono text-xs text-hud-muted uppercase tracking-widest">Dev OTP</span>
                  <span className="font-mono font-black text-xl text-hud-cyan tracking-[0.4em]">{devOtp}</span>
                </div>
              )}

              <div className="space-y-2">
                <label className="block font-mono text-xs uppercase tracking-widest text-hud-muted text-center">
                  6-Digit Access Code
                </label>
                <input
                  ref={otpRef}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otpInput}
                  onChange={e => setOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="______"
                  autoComplete="one-time-code"
                  className={`w-full px-4 py-4 text-center text-3xl font-mono font-black tracking-[0.5em] border-2 bg-hud-panel
                    focus:outline-none focus:border-hud-cyan transition-all placeholder:text-hud-dim placeholder:tracking-[0.3em]
                    ${otpError ? 'border-tier-red text-tier-red' : 'border-hud-dim text-hud-cyan'}`}
                />
                {otpError && (
                  <p className="font-mono text-xs text-tier-red uppercase tracking-wide text-center">{otpError}</p>
                )}
              </div>

              <Button type="submit" variant="primary" size="lg"
                loading={loading} className="w-full" disabled={otpInput.length !== 6}>
                VERIFY ACCESS CODE
              </Button>

              <div className="text-center">
                {countdown > 0 ? (
                  <p className="font-mono text-xs text-hud-dim">
                    RETRANSMIT IN <span className="text-hud-cyan">{String(countdown).padStart(2, '0')}s</span>
                  </p>
                ) : (
                  <button type="button" onClick={handleResend} disabled={loading}
                    className="font-mono text-xs text-hud-muted hover:text-hud-cyan uppercase tracking-widest disabled:opacity-50">
                    RETRANSMIT CODE
                  </button>
                )}
              </div>

              <button type="button" onClick={() => { setStep(1); setOtpInput(''); setOtpError(''); setDevOtp('') }}
                className="w-full font-mono text-xs text-hud-dim hover:text-hud-muted uppercase tracking-widest">
                &lt; CHANGE NUMBER
              </button>
            </form>
          )}

          <div className="border-t border-hud-dim pt-4">
            <Link to="/" className="font-mono text-xs text-hud-muted hover:text-hud-cyan tracking-widest uppercase">
              &lt; BACK TO PORTAL
            </Link>
          </div>
        </div>
      </div>
    </div>

    {/* Blood sugar modal */}
    {showGluModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
        <div className="w-full max-w-sm bg-hud-surface border border-hud-line2/60 p-6 space-y-5"
          style={{ boxShadow: '4px 4px 0 0 #22D3EE' }}>
          <div className="space-y-1">
            <p className="font-mono text-xs text-hud-ink3 tracking-widest uppercase">Optional • Diabetic Patients</p>
            <h2 className="font-mono font-black text-xl text-hud-cyan uppercase tracking-wide">Blood Sugar Level</h2>
            <p className="font-mono text-xs text-hud-muted leading-relaxed">
              Enter your fasting blood sugar (mg/dL) to track it on your dashboard. You can skip this if it doesn't apply to you.
            </p>
          </div>

          <div className="space-y-1">
            <label className="block font-mono text-xs uppercase tracking-widest text-hud-muted">
              Fasting Blood Sugar (mg/dL)
            </label>
            <input
              type="number"
              min={50}
              max={600}
              placeholder="e.g. 95"
              value={gluInput}
              onChange={e => setGluInput(e.target.value)}
              className="w-full px-4 py-3 bg-hud-panel border-2 border-hud-dim text-hud-text font-mono text-sm
                focus:outline-none focus:border-hud-cyan transition-all placeholder:text-hud-dim"
              autoFocus
              onKeyDown={e => e.key === 'Enter' && handleGluSave()}
            />
            <p className="font-mono text-[10px] text-hud-ink3">Normal fasting range: 70–99 mg/dL</p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleGluSkip}
              className="flex-1 py-2.5 font-mono text-xs text-hud-muted uppercase tracking-widest border border-hud-dim hover:text-hud-cyan hover:border-hud-cyan transition"
            >
              Skip
            </button>
            <Button
              onClick={handleGluSave}
              variant="primary"
              loading={gluSaving}
              className="flex-1"
            >
              Save & Continue
            </Button>
          </div>
        </div>
      </div>
    )}
    </>
  )
}
