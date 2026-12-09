import './style.css'

const CAL_LINK = 'techomi-forge/30min'
const CAL_NS = 'scoping'

const year = document.getElementById('year')
if (year) year.textContent = String(new Date().getFullYear())

// Cal.com inline embed: the official loader snippet, queueing calls until embed.js has loaded.
function loadCal(): any {
  const w = window as any
  if (w.Cal) return w.Cal
  const queue = (api: any, args: unknown) => api.q.push(args)
  const cal: any = function (...args: unknown[]) {
    if (!cal.loaded) {
      cal.ns = {}
      cal.q = cal.q || []
      document.head.appendChild(document.createElement('script')).src = 'https://app.cal.com/embed/embed.js'
      cal.loaded = true
    }
    if (args[0] === 'init') {
      const api: any = (...a: unknown[]) => queue(api, a)
      api.q = []
      const namespace = args[1]
      if (typeof namespace === 'string') {
        cal.ns[namespace] = cal.ns[namespace] || api
        queue(cal.ns[namespace], args)
        queue(cal, ['initNamespace', namespace])
      } else {
        queue(cal, args)
      }
      return
    }
    queue(cal, args)
  }
  cal.q = []
  w.Cal = cal
  return cal
}

const inline = document.getElementById('cal-inline')
if (inline) {
  const Cal = loadCal()
  Cal('init', CAL_NS, { origin: 'https://cal.com' })
  Cal.ns[CAL_NS]('inline', {
    elementOrSelector: '#cal-inline',
    calLink: CAL_LINK,
    config: {
      layout: 'month_view',
      theme: 'dark',
      notes: `Interested in: ${inline.dataset.offer ?? 'a scoping call'}`,
    },
  })
  Cal.ns[CAL_NS]('ui', { theme: 'dark', layout: 'month_view', hideEventTypeDetails: false })
}
