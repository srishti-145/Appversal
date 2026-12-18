import { newOption, newQuestion, uid } from './defaults'
import { Field, Toggle, Section } from './Fields'

const Text = ({ label, value, onChange }) => <Field label={label}><input value={value} onChange={e => onChange(e.target.value)} /></Field>

export default function Content({ data, update, setPage }) {
  const questions = data.questions.slice(0, data.pageCount)
  // Questions are never deleted on count decrease, so typed work comes back
  const setCount = n => {
    if (n < 1 || n > 20) return
    update(d => ({ ...d, pageCount: n, questions: [...d.questions, ...Array.from({ length: Math.max(0, n - d.questions.length) }, newQuestion)] }))
    setPage(0)
  }
  const edit = (id, patch) => update(d => ({ ...d, questions: d.questions.map(q => q.id === id ? { ...q, ...patch } : q) }))
  const thank = patch => update(d => ({ ...d, thank: { ...d.thank, ...patch } }))

  const upload = async file => {
    if (!file) return
    if (!file.name.toLowerCase().endsWith('.json')) return thank({ media: { url: URL.createObjectURL(file) } })
    try {
      const lottie = JSON.parse(await file.text())
      if (!lottie.layers) throw new Error()
      thank({ media: { lottie } })
    } catch { alert('This file is not a valid Lottie JSON.') }
  }

  return <>
  <Section title="Introduction Page" sub="Set up your survey" icon="📄" color="orange" open>
           <Field label="Number of survey pages (1 to 20)"><select value={data.pageCount} onChange={e => setCount(+e.target.value)}>{Array.from({ length: 20 }, (_, n) => <option key={n}>{n + 1}</option>)}</select></Field>
    </Section>

    {questions.map((q, i) => <div key={q.id} onFocus={() => setPage(i)} onClick={() => setPage(i)}>
      <Section title={`Question ${i + 1}`} sub="Edit this question" icon="▶" color="purple">
        <Text label="Title" value={q.title} onChange={title => edit(q.id, { title })} />
        <Text label="Subtitle" value={q.subtitle} onChange={subtitle => edit(q.id, { subtitle })} />
        <h4>Options</h4>
        {q.options.map((o, n) => <div className="row" key={o.id}>
          <input aria-label={`Option ${n + 1}`} value={o.label} onChange={e => edit(q.id, { options: q.options.map(x => x.id === o.id ? { ...x, label: e.target.value } : x) })} />
          <button disabled={q.options.length <= 2} onClick={() => edit(q.id, { options: q.options.filter(x => x.id !== o.id), conditions: q.conditions.filter(c => c.optionId !== o.id) })}>Delete</button>
        </div>)}
        <button onClick={() => edit(q.id, { options: [...q.options, newOption(`Option ${q.options.length + 1}`)] })}>Add option</button>
        <Toggle label="Additional comments" checked={q.allowComment} onChange={allowComment => edit(q.id, { allowComment })} />
        <h4>Logic</h4>
        {q.conditions.map(c => {
          const set = patch => edit(q.id, { conditions: q.conditions.map(x => x.id === c.id ? { ...x, ...patch } : x) })
          return <div className="row" key={c.id}>
            <select aria-label="If option" value={c.optionId} onChange={e => set({ optionId: e.target.value })}>{q.options.map(o => <option key={o.id} value={o.id}>If {o.label}</option>)}</select>
            <select aria-label="Go to" value={c.goTo} onChange={e => set({ goTo: e.target.value })}>
              {questions.map((x, n) => <option key={x.id} value={x.id}>Go to question {n + 1}</option>)}
              <option value="end">Go to end</option>
            </select>
            <button onClick={() => edit(q.id, { conditions: q.conditions.filter(x => x.id !== c.id) })}>Remove</button>
          </div>
        })}
        <button onClick={() => edit(q.id, { conditions: [...q.conditions, { id: uid(), optionId: q.options[0].id, goTo: 'end' }] })}>Add condition</button>
        <Text label="Submit button text" value={q.buttonText} onChange={buttonText => edit(q.id, { buttonText })} />
      </Section>
    </div>)}

    <div onFocus={() => data.thank.enabled && setPage('end')}>
      <Section title="Thank you page" sub="Customize the final message" icon="✓" color="green">
        <Toggle label="Enable thank you page" checked={data.thank.enabled} onChange={enabled => { thank({ enabled }); setPage(enabled ? 'end' : 0) }} />
        {data.thank.enabled && <>
          <Field label="Upload media (PNG, JPG, JPEG, GIF, Lottie JSON)"><input type="file" accept=".png,.jpg,.jpeg,.gif,.json" onChange={e => upload(e.target.files[0])} /></Field>
          <Text label="Title" value={data.thank.title} onChange={title => thank({ title })} />
          <Text label="Subtitle" value={data.thank.subtitle} onChange={subtitle => thank({ subtitle })} />
          <Text label="CTA button text" value={data.thank.buttonText} onChange={buttonText => thank({ buttonText })} />
          <Field label="Redirect"><select value={data.thank.redirect} onChange={e => thank({ redirect: e.target.value })}><option>URL</option><option>Close survey</option></select></Field>
          {data.thank.redirect === 'URL' && <Text label="Redirect URL" value={data.thank.url} onChange={url => thank({ url })} />}
        </>}
      </Section>
    </div>
  </>
}
