import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { ashaLogin } from '../../api/auth'
import FormInput from '../../components/forms/FormInput'
import Button from '../../components/ui/Button'

export default function AshaLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { toast } = useToast()
  const [form, setForm] = useState({ asha_id: '', pin: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.asha_id.trim()) e.asha_id = 'ASHA ID required'
    if (!form.pin.trim()) e.pin = 'PIN required'
    else if (form.pin.length < 4) e.pin = 'Minimum 4 digits'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const res = await ashaLogin(form.asha_id.trim(), form.pin.trim())
      const { access_token, asha_id, name, district } = res.data?.data || res.data
      login(access_token, 'asha', { asha_id, name, district })
      toast('AUTH SUCCESS — WELCOME', 'success')
      navigate('/asha')
    } catch (err) {
      const msg = err.response?.data?.error || 'Invalid credentials'
      toast(msg, 'error')
      setErrors({ pin: msg })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-hud-bg hud-grid flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-tier-green/5 blur-3xl pointer-events-none" />
      <div className="scan-line" />

      <div className="w-full max-w-md relative z-10">
        {/* Header strip */}
        <div className="border border-tier-green/40 bg-tier-gbg px-4 py-2 flex items-center justify-between mb-0">
          <span className="font-mono text-xs text-tier-green tracking-widest uppercase">AW-ACCESS // AUTHENTICATION</span>
          <span className="status-dot bg-tier-green" />
        </div>

        <div className="hud-panel p-8 space-y-6" style={{ borderColor: 'rgba(16,240,160,0.4)', boxShadow: '4px 4px 0 0 #065f46, 0 0 24px rgba(16,240,160,0.1)' }}>
          <span className="hud-bracket-tr" style={{ borderColor:'#10F0A0' }} />
          <span className="hud-bracket-bl" style={{ borderColor:'#10F0A0' }} />
          <div className="space-y-1">
            <p className="font-mono text-xs text-hud-dim tracking-widest">MODULE: ASHA WORKER PORTAL</p>
            <h1 className="font-mono font-black text-2xl text-tier-green tracking-wide uppercase">
              Worker Login
            </h1>
            <p className="font-mono text-xs text-hud-muted">ENTER CREDENTIALS TO AUTHENTICATE</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput label="ASHA Worker ID" placeholder="ASHA-KA-001"
              value={form.asha_id} onChange={e => setForm(f => ({ ...f, asha_id: e.target.value }))}
              error={errors.asha_id} autoComplete="username" />
            <FormInput label="Security PIN" type="password" placeholder="4-6 digit PIN"
              value={form.pin} onChange={e => setForm(f => ({ ...f, pin: e.target.value }))}
              error={errors.pin} maxLength={6} autoComplete="current-password" />

            <Button type="submit" variant="success" size="lg" loading={loading} className="w-full">
              AUTHENTICATE
            </Button>
          </form>

          <div className="border-t border-hud-dim pt-4 flex items-center justify-between">
            <Link to="/" className="font-mono text-xs text-hud-muted hover:text-hud-cyan tracking-widest uppercase">
              &lt; BACK
            </Link>
            <span className="font-mono text-xs text-hud-dim">Contact supervisor for access</span>
          </div>
        </div>
      </div>
    </div>
  )
}
