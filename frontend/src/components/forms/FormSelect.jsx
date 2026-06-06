export default function FormSelect({ label, options, error, className = '', ...props }) {
  return (
    <div className={`space-y-1 ${className}`}>
      {label && (
        <label className="block font-mono text-xs uppercase tracking-widest text-hud-muted">
          {label}
        </label>
      )}
      <select
        className={`w-full px-4 py-3 bg-hud-panel border-2 text-hud-text font-mono text-sm
          focus:outline-none focus:border-hud-cyan focus:shadow-glow transition-all
          ${error ? 'border-tier-red' : 'border-hud-dim'}`}
        {...props}
      >
        {options.map(o => (
          <option key={o.value} value={o.value} className="bg-hud-panel">{o.label}</option>
        ))}
      </select>
      {error && <p className="font-mono text-xs text-tier-red uppercase tracking-wide">{error}</p>}
    </div>
  )
}
