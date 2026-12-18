const OPTIONS = {
  fontFamily: ['Figtree', 'Poppins', 'Merriweather', 'Georgia', 'Arial'],
  fontWeight: [300, 400, 500, 600, 700],
  alignment: ['left', 'center', 'right'],
  layout: ['radio', 'checkbox', 'filled', 'alternative'],
  crossStyle: ['circle', 'square', 'plain'],
}
const nice = k => k.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase())

export const Field = ({ label, children }) => <label className="field"><span>{label}</span>{children}</label>
export const Toggle = ({ label, checked, onChange }) => (
  <label className="toggle"><span>{label}</span><input type="checkbox" role="switch" checked={checked} onChange={e => onChange(e.target.checked)} /></label>
)
export const Section = ({ title, sub, icon, color, children, ...rest }) => (
  <details className="card" {...rest}>
    <summary>
      {icon && <b className={`badge ${color}`}>{icon}</b>}
      <span><strong>{title}</strong>{sub && <small>{sub}</small>}</span>
    </summary>
    <div className="body">{children}</div>
  </details>
)

// Picks the right control from the key and value, so every styling panel is data-driven
export function AutoFields({ value, onChange }) {
  return <div className="grid">{Object.entries(value).map(([k, v]) => {
    const set = next => onChange({ ...value, [k]: next })
    const label = nice(k)
    if (k === 'customIcon') return <Field key={k} label="Upload cross icon">
      <input type="file" accept="image/*" onChange={e => e.target.files[0] && set(URL.createObjectURL(e.target.files[0]))} />
      {v && <button type="button" onClick={() => set(null)}>Remove icon</button>}
    </Field>
    if (typeof v === 'boolean') return <Toggle key={k} label={label} checked={v} onChange={set} />
    if (OPTIONS[k]) return <Field key={k} label={label}>
      <select value={v} onChange={e => set(typeof v === 'number' ? +e.target.value : e.target.value)}>{OPTIONS[k].map(o => <option key={o}>{o}</option>)}</select>
    </Field>
    if (typeof v === 'object') return <fieldset key={k}><legend>{label}</legend><AutoFields value={v} onChange={set} /></fieldset>
    if (/color/i.test(k)) return <Field key={k} label={label}><input type="color" value={v} onChange={e => set(e.target.value)} /></Field>
    return <Field key={k} label={label}>
      <input type="number" step={k === 'backdropOpacity' ? 0.1 : 1} min={k === 'margin' ? undefined : 0} max={k === 'backdropOpacity' ? 1 : undefined} value={v} onChange={e => set(+e.target.value)} />
    </Field>
  })}</div>
}
