import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { doctorLogin } from '../../api/auth'
import FormInput from '../../components/forms/FormInput'
import Button from '../../components/ui/Button'

export default function DoctorLogin() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const { toast } = useToast()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.email.trim()) e.email = 'Email required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.password) e.password = 'Password required'
    else if (form.password.length < 6) e.password = 'Min 6 characters'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const res = await doctorLogin(form.email.trim(), form.password)
      const { access_token, doctor_id, name, district } = res.data?.data || res.data
      login(access_token, 'doctor', { doctor_id, name, district, email: form.email })
      toast('AUTH SUCCESS — WELCOME DR.', 'success')
      navigate('/doctor')
    } catch (err) {
      const msg = err.response?.data?.error || 'Invalid credentials'
      toast(msg, 'error')
      setErrors({ password: msg })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-hud-bg hud-grid flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-hud-blue/5 blur-3xl pointer-events-none" />
      <div className="scan-line" />

      <div className="w-full max-w-md relative z-10">
        <div className="border border-hud-blue/40 bg-hud-surface px-4 py-2 flex items-center justify-between mb-0">
          <span className="font-mono text-xs text-hud-blue tracking-widest uppercase">DR-ACCESS // SECURE LOGIN</span>
          <span className="status-dot bg-hud-blue" style={{ boxShadow: '0 0 8px #0066FF' }} />
        </div>

        <div className="hud-panel p-8 space-y-6" style={{ borderColor: 'rgba(37,99,235,0.5)', boxShadow: '4px 4px 0 0 #1e3a8a, 0 0 24px rgba(37,99,235,0.1)' }}>
          <span className="hud-bracket-tr" style={{ borderColor:'#2563EB' }} />
          <span className="hud-bracket-bl" style={{ borderColor:'#2563EB' }} />
          <div className="space-y-1">
            <p className="font-mono text-xs text-hud-dim tracking-widest">MODULE: PHYSICIAN DASHBOARD</p>
            <h1 className="font-mono font-black text-2xl text-hud-blue tracking-wide uppercase">
              Doctor Login
            </h1>
            <p className="font-mono text-xs text-hud-muted">SECURE CREDENTIAL VERIFICATION</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput label="Email Address" type="email" placeholder="doctor@hospital.com"
              value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              error={errors.email} autoComplete="email" />

            <div className="space-y-1">
              <label className="block font-mono text-xs uppercase tracking-widest text-hud-muted">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter password"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  autoComplete="current-password"
                  className={`w-full px-4 py-3 pr-14 bg-hud-panel border-2 text-hud-text font-mono text-sm
                    focus:outline-none focus:border-hud-blue transition-all placeholder:text-hud-dim
                    ${errors.password ? 'border-tier-red' : 'border-hud-dim'}`}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-hud-muted hover:text-hud-cyan border border-hud-dim px-2 py-0.5">
                  {showPass ? 'HIDE' : 'SHOW'}
                </button>
              </div>
              {errors.password && <p className="font-mono text-xs text-tier-red uppercase">{errors.password}</p>}
            </div>

            <Button type="submit" variant="blue" size="lg" loading={loading} className="w-full">
              AUTHENTICATE
            </Button>
          </form>

          <div className="border-t border-hud-dim pt-4">
            <Link to="/" className="font-mono text-xs text-hud-muted hover:text-hud-cyan tracking-widest uppercase">
              &lt; BACK TO PORTAL
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
