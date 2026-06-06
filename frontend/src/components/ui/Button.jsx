export default function Button({ children, variant = 'primary', size = 'md', loading = false, className = '', ...props }) {
  const base = 'relative inline-flex items-center justify-center gap-2 font-mono font-bold uppercase tracking-widest transition-all duration-150 disabled:opacity-40 focus:outline-none'

  const variants = {
    primary: 'bg-hud-cyan text-hud-bg border border-hud-cyan hover:bg-transparent hover:text-hud-cyan',
    blue:    'bg-hud-blue text-white border border-hud-blue hover:bg-transparent hover:text-hud-blueB',
    danger:  'bg-tier-red text-white border border-tier-red hover:bg-transparent hover:text-tier-red',
    success: 'bg-tier-green text-hud-bg border border-tier-green hover:bg-transparent hover:text-tier-green',
    outline: 'bg-transparent text-hud-cyan border border-hud-cyan hover:bg-hud-cyan hover:text-hud-bg',
    ghost:   'bg-transparent text-hud-muted border border-hud-dim hover:border-hud-cyan hover:text-hud-cyan',
  }

  const shadows = {
    primary: '4px 4px 0 0 #2563EB, 0 0 24px rgba(34,211,238,0.3)',
    blue:    '4px 4px 0 0 #1e40af',
    danger:  '4px 4px 0 0 #9f1239',
    success: '4px 4px 0 0 #065f46',
    outline: '4px 4px 0 0 #2563EB',
    ghost:   'none',
  }

  const sizes = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  return (
    <button
      className={`${base} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      disabled={loading || props.disabled}
      style={{ boxShadow: (loading || props.disabled) ? 'none' : (shadows[variant] || shadows.primary) }}
      {...props}
    >
      {/* corner brackets for primary/outline */}
      {(variant === 'primary' || variant === 'outline') && !loading && !props.disabled && (
        <>
          <span style={{ position:'absolute', top:-1, left:-1, width:8, height:8, borderTop:'2px solid rgba(0,21,32,0.5)', borderLeft:'2px solid rgba(0,21,32,0.5)', pointerEvents:'none' }} />
          <span style={{ position:'absolute', top:-1, right:-1, width:8, height:8, borderTop:'2px solid rgba(0,21,32,0.5)', borderRight:'2px solid rgba(0,21,32,0.5)', pointerEvents:'none' }} />
          <span style={{ position:'absolute', bottom:-1, left:-1, width:8, height:8, borderBottom:'2px solid rgba(0,21,32,0.5)', borderLeft:'2px solid rgba(0,21,32,0.5)', pointerEvents:'none' }} />
          <span style={{ position:'absolute', bottom:-1, right:-1, width:8, height:8, borderBottom:'2px solid rgba(0,21,32,0.5)', borderRight:'2px solid rgba(0,21,32,0.5)', pointerEvents:'none' }} />
        </>
      )}
      {loading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent animate-spin" />
      )}
      {children}
    </button>
  )
}
