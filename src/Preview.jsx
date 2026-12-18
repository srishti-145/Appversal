import { useEffect, useState } from 'react'
import Lottie from 'lottie-react'

const margin = m => `${m.top}px ${m.right}px ${m.bottom}px ${m.left}px`
const radius = r => `${r.topLeft}px ${r.topRight}px ${r.bottomRight}px ${r.bottomLeft}px`
const flex = { left: 'flex-start', center: 'center', right: 'flex-end' }
const type = s => ({ color: s.color, fontFamily: s.fontFamily, fontSize: s.fontSize, fontWeight: s.bold ? 800 : s.fontWeight, fontStyle: s.italic ? 'italic' : 'normal', textDecoration: s.underline ? 'underline' : 'none', textAlign: s.alignment })
const text = s => ({ ...type(s), margin: margin(s.margin), overflowWrap: 'anywhere' })
const boxed = s => ({ ...type(s), background: s.backgroundColor, border: `${s.borderWidth}px solid ${s.borderColor}` })
const button = s => ({ ...boxed(s), height: s.height, width: s.fullWidth ? `calc(100% - ${s.margin.left + s.margin.right}px)` : s.width, borderRadius: radius(s.radius), margin: margin(s.margin), alignSelf: flex[s.alignment], flexShrink: 0 })

export default function Preview({ data, page, setPage }) {
  const { style: st, thank } = data
  const questions = data.questions.slice(0, data.pageCount)
  const isEnd = page === 'end' && thank.enabled
  const i = Math.min(typeof page === 'number' ? page : 0, questions.length - 1)
  const q = questions[i]
  const [picked, setPicked] = useState({})
  const [visible, setVisible] = useState(true)
  const [replay, setReplay] = useState(0)
  const delay = st.appearance.delaySeconds

  useEffect(() => {
    setVisible(false)
    const t = setTimeout(() => setVisible(true), delay * 1000)
    return () => clearTimeout(t)
  }, [delay, replay])

  const { layout } = st.optionList
  const chosen = picked[q.id] || []
  const choose = id => setPicked({ ...picked, [q.id]: layout !== 'checkbox' ? [id] : chosen.includes(id) ? chosen.filter(x => x !== id) : [...chosen, id] })
  const finish = () => thank.enabled ? setPage('end') : setVisible(false)
  const submit = () => {
    const rule = q.conditions.find(c => chosen.includes(c.optionId))
    const target = rule ? questions.findIndex(x => x.id === rule.goTo) : i + 1
    if (rule?.goTo === 'end' || target < 0 || target >= questions.length) finish()
    else setPage(target)
  }
  const done = () => {
    if (thank.redirect === 'URL' && /^https?:\/\//.test(thank.url)) window.open(thank.url, '_blank', 'noopener')
    setVisible(false)
  }
  const c = st.crossButton
  const a = st.appearance

  return <aside>
    <div className="chips">
      {questions.map((x, n) => <button key={x.id} className={!isEnd && n === i ? 'on' : ''} onClick={() => { setPage(n); setVisible(true) }}>Q{n + 1}</button>)}
      {thank.enabled && <button className={isEnd ? 'on' : ''} onClick={() => { setPage('end'); setVisible(true) }}>Thank you</button>}
      <button onClick={() => { setPage(0); setPicked({}); setReplay(replay + 1) }}>Replay</button>
    </div>
    <div className="phone">
      <div className="app"><i /><i /><i /><i /></div>
      {visible && <>
        <div className="backdrop" style={{ background: a.backdropColor, opacity: a.backdropOpacity }} />
        <div className="sheet" style={{ background: a.backgroundColor, borderRadius: radius(a.radius) }}>
          {c.enabled && <button className="cross" aria-label="Close survey" onClick={() => setVisible(false)} style={{
            width: c.size, height: c.size, margin: margin(c.margin), color: c.crossColor, fontSize: c.size * 0.6,
            background: c.crossStyle === 'plain' ? 'none' : c.fillColor,
            border: c.crossStyle === 'plain' ? 'none' : `1px solid ${c.strokeColor}`,
            borderRadius: c.crossStyle === 'circle' ? '50%' : 6,
          }}>{c.customIcon ? <img src={c.customIcon} alt="" /> : '✕'}</button>}
          <div className="scroll" style={{ paddingTop: c.enabled ? c.size + 16 : 20 }}>
            {isEnd ? <>
              {thank.media && <div style={{ width: st.thankYouImage.width, height: st.thankYouImage.height, maxWidth: '100%', margin: margin(st.thankYouImage.margin), alignSelf: 'center', flexShrink: 0 }}>
                {thank.media.lottie ? <Lottie animationData={thank.media.lottie} style={{ height: '100%' }} /> : <img className="media" src={thank.media.url} alt="" />}
              </div>}
              <h2 style={text(st.thankYouTitle)}>{thank.title}</h2>
              <p style={text(st.thankYouSubtitle)}>{thank.subtitle}</p>
              <button style={button(st.thankYouButton)} onClick={done}>{thank.buttonText}</button>
            </> : <>
              <h2 style={text(st.questionTitle)}>{q.title}</h2>
              <p style={text(st.subtitle)}>{q.subtitle}</p>
              <div className={layout === 'alternative' ? 'options two' : 'options'} style={{ gap: st.optionList.optionSpacing }}>
                {q.options.map((o, n) => {
                  const on = chosen.includes(o.id)
                  const s = on ? st.selectedOption : st.unselectedOption
                  return <button key={o.id} aria-pressed={on} onClick={() => choose(o.id)} style={{ ...boxed(s), minHeight: st.optionList.optionHeight, borderRadius: radius(st.optionList.radius), gap: st.optionList.bulletSpacing, justifyContent: flex[s.alignment] }}>
                    {(layout === 'radio' || layout === 'checkbox') && <span className={`bullet ${layout}`}>{on ? (layout === 'radio' ? '●' : '✓') : ''}</span>}
                    {layout === 'alternative' && <b>{String.fromCharCode(65 + (n % 26))}</b>}
                    <span>{o.label}</span>
                  </button>
                })}
              </div>
              {q.allowComment && <textarea key={q.id} placeholder="Additional comments" style={{ ...boxed(st.additionalComment), borderRadius: 10 }} />}
              <button style={button(st.ctaButton)} onClick={submit}>{q.buttonText}</button>
            </>}
          </div>
        </div>
      </>}
    </div>
  </aside>
}
