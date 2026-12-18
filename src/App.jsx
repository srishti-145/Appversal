import { useState } from 'react'
import { initial } from './defaults'
import { AutoFields, Section } from './Fields'
import Content from './Content'
import Preview from './Preview'

export default function App() {
  const [data, setData] = useState(initial)
  const [tab, setTab] = useState('content')
  const [page, setPage] = useState(0)
  const setStyle = (key, value) => setData(d => ({ ...d, style: { ...d.style, [key]: value } }))

  return <>
    <header>
      <h1>Survey Campaign Builder</h1>
      <nav>{['content', 'styling'].map(t => <button key={t} className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>)}</nav>
    </header>
    <main>
      <div className="editor">
        {tab === 'content'
          ? <Content data={data} update={setData} setPage={setPage} />
          : Object.entries(data.style).map(([key, value]) => <div key={key} onFocus={() => setPage(key.startsWith('thankYou') ? 'end' : page === 'end' ? 0 : page)}>
              <Section title={key.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase())}>
                <AutoFields value={value} onChange={v => setStyle(key, v)} />
              </Section>
            </div>)}
      </div>
      <Preview data={data} page={page} setPage={setPage} />
    </main>
  </>
}
