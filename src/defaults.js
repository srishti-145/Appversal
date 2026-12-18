export const uid = () => Math.random().toString(36).slice(2, 9)
export const newOption = label => ({ id: uid(), label })
export const newQuestion = () => ({
  id: uid(), title: 'How was your experience?', subtitle: 'Pick the answer that fits best.',
  options: [newOption('Great'), newOption('Could be better')],
  allowComment: false, buttonText: 'Submit', conditions: [],
})
const box = (top = 0, right = 0, bottom = 0, left = 0) => ({ top, right, bottom, left })
const corners = n => ({ topLeft: n, topRight: n, bottomLeft: n, bottomRight: n })
const font = (size, weight, alignment = 'left') => ({ fontFamily: 'Figtree', fontSize: size, fontWeight: weight, bold: false, italic: false, underline: false, alignment })
const text = (color, size, weight, alignment) => ({ color, ...font(size, weight, alignment), margin: box(0, 0, 8, 0) })
const field = (borderColor, color, backgroundColor) => ({ borderColor, color, backgroundColor, borderWidth: 1, ...font(14, 400) })
const button = () => ({ fullWidth: true, borderColor: '#1b2030', color: '#ffffff', backgroundColor: '#1b2030', ...font(15, 600, 'center'), height: 46, width: 160, borderWidth: 1, radius: corners(12), margin: box(14) })

export const initial = {
  pageCount: 1,
  questions: [newQuestion()],
  thank: { enabled: true, media: null, title: 'Thank you!', subtitle: 'Your answers help us improve.', buttonText: 'Done', redirect: 'Close survey', url: 'https://example.com' },
  style: {
    appearance: { backgroundColor: '#ffffff', radius: { topLeft: 24, topRight: 24, bottomLeft: 0, bottomRight: 0 }, delaySeconds: 0, backdropColor: '#111827', backdropOpacity: 0.5 },
    questionTitle: text('#1b2030', 20, 700),
    subtitle: text('#667085', 14, 400),
    optionList: { layout: 'radio', optionHeight: 46, bulletSpacing: 10, optionSpacing: 8, radius: corners(12) },
    selectedOption: field('#1b2030', '#1b2030', '#f2f4f7'),
    unselectedOption: field('#d8dce6', '#1b2030', '#ffffff'),
    additionalComment: field('#d8dce6', '#1b2030', '#f8f9fb'),
    ctaButton: button(),
    crossButton: { enabled: true, crossStyle: 'circle', customIcon: null, crossColor: '#475467', fillColor: '#f2f4f7', strokeColor: '#d0d5dd', size: 30, margin: box(12, 12) },
    thankYouTitle: text('#1b2030', 22, 700, 'center'),
    thankYouSubtitle: text('#667085', 14, 400, 'center'),
    thankYouImage: { width: 140, height: 140, margin: box(8, 0, 16, 0) },
    thankYouButton: button(),
  },
}