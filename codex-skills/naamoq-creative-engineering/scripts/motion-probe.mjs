// For an isolated local Playwright page. No navigation, network requests,
// file access, recording of text or selector discovery. Pass unique selectors.
function validate(selectors) {
  if (!Array.isArray(selectors) || !selectors.length ||
      selectors.some(s => typeof s !== 'string' || !s.trim()) ||
      new Set(selectors).size !== selectors.length) throw Error('Pass unique, non-empty selectors')
}

export async function snapshot(page, selectors) {
  validate(selectors)
  return page.evaluate(async list => {
    await document.fonts.ready
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const boxes = list.map(q => {
      const nodes = document.querySelectorAll(q)
      if (nodes.length !== 1) throw Error(q + ' matched ' + nodes.length + ' elements')
      const el = nodes[0], r = el.getBoundingClientRect(), css = getComputedStyle(el)
      return [q, {x:r.x, y:r.y, width:r.width, height:r.height,
        opacity:Number(css.opacity), visibility:css.visibility, display:css.display,
        fontSize:css.fontSize, lineHeight:css.lineHeight}]
    })
    return {width:innerWidth, height:innerHeight, dpr:devicePixelRatio,
      time:performance.now(), scrollX, scrollY, overflowX:Math.max(0,document.documentElement.scrollWidth-innerWidth),
      reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,
      boxes:Object.fromEntries(boxes)}
  }, selectors)
}

export function displacement(before, after) {
  for (const k of ['width','height','dpr','reduced']) {
    if (before[k] !== after[k]) throw Error('Changed ' + k + ' between samples')
  }
  const keys = Object.keys(before.boxes)
  if (keys.length !== Object.keys(after.boxes).length) throw Error('Different selector sets')
  const boxes = keys.map(q => {
    if (!Object.hasOwn(after.boxes,q)) throw Error('Missing selector ' + q)
    const a=before.boxes[q], b=after.boxes[q]
    return [q, {dx:b.x-a.x, dy:b.y-a.y, dw:b.width-a.width, dh:b.height-a.height}]
  })
  return {scrollX:after.scrollX-before.scrollX, scrollY:after.scrollY-before.scrollY,
    boxes:Object.fromEntries(boxes)}
}

// Install before the triggering gesture. Each selector counts the inclusive
// subtree. An animation in two nested watched regions contributes to each.
// Counts calls that successfully created animations, not finished playback.
export async function observeEntrances(page, selectors) {
  validate(selectors)
  const key = await page.evaluate(list => {
    const id = '__nce_probe_v1__'
    if (Object.hasOwn(window,id)) throw Error('A probe is already active')
    for (const q of list) {
      if (document.querySelectorAll(q).length !== 1) throw Error('Expected one target for ' + q)
    }
    const group = () => ({waapi:0, css:0, transitions:0})
    const counts = list.map(group)
    function count(target, kind) {
      if (!(target instanceof Element)) return
      list.forEach((q,i) => {
        if (target.closest(q)) counts[i][kind]++
      })
    }
    const original = Element.prototype.animate
    function tracked(...args) {
      const animation = original.apply(this,args)
      count(this,'waapi')
      return animation
    }
    const css = event => count(event.target,'css')
    const transition = event => count(event.target,'transitions')
    Element.prototype.animate = tracked
    document.addEventListener('animationstart',css,true)
    document.addEventListener('transitionstart',transition,true)
    const token = String(performance.timeOrigin) + '/' + String(performance.now())
    window[id] = {token, read(reset) {
      const output = Object.fromEntries(list.map((q,i)=>[q,{...counts[i]}]))
      if (reset) list.forEach((_,i)=>{ counts[i]=group() })
      return output
    }, close() {
      if (Element.prototype.animate === tracked) Element.prototype.animate = original
      document.removeEventListener('animationstart',css,true)
      document.removeEventListener('transitionstart',transition,true)
      delete window[id]
    }}
    return {id,token}
  }, selectors)
  return {
    read(reset=false) {
      return page.evaluate(({id,token,reset}) => {
        if (window[id]?.token !== token) throw Error('Probe closed or document changed')
        return window[id].read(reset)
      }, {...key,reset})
    },
    async close() {
      if (page.isClosed()) return
      await page.evaluate(({id,token})=>{
        if (window[id]?.token === token) window[id].close()
      },key)
    }
  }
}

// Start this before the gesture and await it afterwards. Samples foreground
// requestAnimationFrame cadence, which does not prove GPU presentation rate.
export async function cadence(page, durationMs=1500) {
  if (!Number.isFinite(durationMs) || durationMs<250 || durationMs>10000)
    throw Error('Choose 250 to 10000 milliseconds')
  return page.evaluate(ms => new Promise((resolve,reject)=>{
    if (document.hidden) { reject(Error('A visible page is required')); return }
    let first, previous, frame
    const dt=[]
    const timeout=setTimeout(()=>stop('Frame sampling timed out'),ms+2500)
    function hidden(){if (document.hidden) stop('Page hidden during sampling')}
    function stop(error){
      clearTimeout(timeout)
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange',hidden)
      if (error || dt.length<2) {reject(Error(error || 'Insufficient frames'));return}
      const samples=[...dt].sort((a,b)=>a-b)
      const pct=p=>samples[Math.ceil(p*samples.length)-1]
      resolve({intervals:dt.length,elapsedMs:previous-first,p50Ms:pct(.5),
        p95Ms:pct(.95),worstMs:pct(1),above33ms:dt.filter(n=>n>33.33).length})
    }
    function tick(t){
      if (first===undefined) first=t
      else dt.push(t-previous)
      previous=t
      if (t-first>=ms) stop()
      else frame=requestAnimationFrame(tick)
    }
    document.addEventListener('visibilitychange',hidden)
    frame=requestAnimationFrame(tick)
  }),durationMs)
}
