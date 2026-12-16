/** The runner is drawn on a low-resolution grid, independent of display density. */
export function startRunner() {
  const track = document.querySelector<HTMLElement>('#track')!
  const canvas = track.querySelector('canvas')!
  const ctx = canvas.getContext('2d')!
  const play = document.querySelector<HTMLButtonElement>('#play')!
  const jump = document.querySelector<HTMLButtonElement>('#jump')!
  const status = document.querySelector<HTMLOutputElement>('#game-status')!
  const score = document.querySelector<HTMLElement>('#score')!
  type Mode = 'ready' | 'running' | 'paused' | 'over'
  let mode: Mode = 'ready'
  let width = 0,
    x = 0,
    height = 0,
    velocity = 0,
    distance = 0,
    best = 0,
    previous = 0,
    frame = 0
  const floor = 62
  const obstacles: { x: number; large: boolean }[] = []
  try {
    best = Number(localStorage.getItem('kb-dino-best')) || 0
  } catch {
    /* Storage is optional. */
  }
  function rect(x: number, y: number, w: number, h: number, c: string) {
    ctx.fillStyle = c
    ctx.fillRect(Math.round(x), Math.round(y), w, h)
  }
  // The mint-green hatchling wears a red field scarf.
  function dino() {
    const step = height ? -1 : Math.floor(distance / 8) % 2
    const edge = '#123c36',
      body = '#36b692',
      lit = '#81e1aa',
      dark = '#197866',
      belly = '#ffefae'
    const y = floor - 28 - height
    ctx.save()
    ctx.translate(Math.round(x), Math.round(y))
    rect(-1, 27 + height, 34, 1, '#42663065')
    if (step === 0) {
      rect(9, 22, 6, 6, edge)
      rect(12, 25, 6, 3, edge)
      rect(10, 23, 4, 3, dark)
      rect(18, 22, 6, 4, edge)
      rect(21, 23, 5, 3, edge)
      rect(19, 22, 4, 2, body)
    } else {
      rect(10, 21, 5, 5, edge)
      rect(7, 23, 5, 3, edge)
      rect(10, 22, 4, 2, dark)
      rect(17, 22, 6, step < 0 ? 4 : 6, edge)
      rect(20, step < 0 ? 23 : 25, 6, 3, edge)
      rect(18, 23, 4, step < 0 ? 1 : 3, body)
    }
    rect(7, 16, 14, 7, edge)
    rect(10, 13, 14, 10, edge)
    rect(11, 21, 10, 3, edge)
    rect(3, 16, 8, 5, edge)
    rect(1, 14, 4, 6, edge)
    rect(0, 12, 3, 5, edge)
    rect(1, 14, 1, 2, body)
    rect(2, 16, 3, 2, body)
    rect(4, 17, 7, 3, dark)
    rect(8, 17, 12, 5, body)
    rect(11, 14, 12, 8, body)
    rect(12, 21, 8, 2, dark)
    rect(18, 15, 5, 5, belly)
    rect(16, 19, 5, 3, belly)
    rect(12, 18, 2, 2, lit)
    rect(9, 18, 1, 1, lit)
    rect(22, 16, 5, 3, edge)
    rect(22, 16, 4, 2, body)
    rect(10, 5, 5, 5, edge)
    rect(11, 6, 3, 3, '#ffb34d')
    rect(14, 1, 5, 6, edge)
    rect(15, 2, 3, 4, '#ffb34d')
    rect(20, 0, 4, 4, edge)
    rect(21, 1, 2, 3, '#ffb34d')
    rect(13, 4, 15, 10, edge)
    rect(16, 2, 10, 12, edge)
    rect(23, 7, 9, 7, edge)
    rect(16, 10, 14, 6, edge)
    rect(14, 5, 13, 8, body)
    rect(16, 3, 9, 9, body)
    rect(16, 3, 9, 1, lit)
    rect(14, 5, 2, 6, lit)
    rect(25, 8, 6, 4, body)
    rect(18, 12, 12, 2, belly)
    rect(20, 14, 7, 1, belly)
    rect(19, 6, 5, 5, '#fffdf0')
    rect(21, 6, 3, 5, edge)
    rect(21, 6, 1, 1, '#fff')
    rect(29, 9, 1, 1, edge)
    rect(25, 12, 6, 1, edge)
    rect(17, 11, 3, 1, '#ffaf7a')
    rect(12, 12, 6, 3, edge)
    rect(14, 14, 8, 3, edge)
    rect(6, 11, 8, 3, edge)
    rect(3, 10, 5, 4, edge)
    rect(4, 11, 4, 2, '#e94a36')
    rect(7, 12, 8, 1, '#ff8060')
    rect(13, 13, 5, 2, '#ef442b')
    rect(15, 15, 6, 1, '#fb6e3c')
    ctx.restore()
  }
  function mushroom(px: number, large: boolean) {
    const base = '#553529',
      cap = '#e3542e',
      cream = '#fff4ca'
    const h = large ? 16 : 13
    const top = floor - h
    rect(px - 1, floor - 1, 17, 1, '#57743388')
    rect(px + 4, top + 7, 7, h - 7, base)
    rect(px + 5, top + 8, 5, h - 9, cream)
    rect(px + 8, top + 8, 2, h - 9, '#d89c59')
    rect(px, top + 4, 15, 5, base)
    rect(px + 2, top + 2, 11, 6, base)
    rect(px + 4, top, 7, 5, base)
    rect(px + 1, top + 5, 13, 3, cap)
    rect(px + 3, top + 3, 9, 5, cap)
    rect(px + 5, top + 1, 5, 4, cap)
    rect(px + 2, top + 7, 11, 1, '#af3722')
    rect(px + 5, top + 2, 3, 2, cream)
    rect(px + 10, top + 5, 2, 2, cream)
    rect(px + 2, top + 5, 2, 1, cream)
    if (large) {
      rect(px + 14, floor - 5, 5, 5, base)
      rect(px + 15, floor - 4, 3, 3, cream)
      rect(px + 12, floor - 6, 9, 3, base)
      rect(px + 14, floor - 8, 5, 3, base)
      rect(px + 13, floor - 6, 7, 2, cap)
      rect(px + 15, floor - 7, 3, 2, cream)
    }
  }
  function paint() {
    ctx.clearRect(0, 0, width, canvas.height)
    rect(0, floor, width, 16, '#8e5637')
    rect(0, floor, width, 3, '#d2e878')
    rect(0, floor + 3, width, 3, '#6c9d3d')
    rect(0, floor + 6, width, 2, '#744730')
    for (let i = 0; i < width + 20; i += 13) {
      const k = i - Math.floor(distance % 13)
      rect(k, floor + 2, 4, 2, '#95c04b')
      rect(k + 4, floor + 4, 6, 3, '#598832')
      rect(k + 1, floor + 8, 4, 2, '#bd8150')
      rect(k + 6, floor + 12, 5, 2, '#70432d')
      rect(k + 8, floor + 10, 3, 1, '#aa6b42')
      rect(k - 2, floor + 14, 4, 2, '#9f6642')
    }
    for (const o of obstacles) mushroom(o.x, o.large)
    if (mode === 'running' && !height) {
      for (let n = 0; n < 3; n++) {
        const age = (distance * 0.048 + n / 3) % 1
        rect(
          x + 8 - 22 * age,
          floor - 1 - 7 * age,
          3 - age * 2,
          2 - age,
          '#fff3b9',
        )
      }
    }
    dino()
    score.textContent =
      'Score ' + Math.floor(distance / 10) + '  ·  Best ' + best
  }
  function setMode(next: Mode) {
    mode = next
    track.dataset.mode = mode
    play.querySelector('span')!.textContent = {
      ready: 'Play Dino Run',
      running: 'Pause game',
      paused: 'Resume game',
      over: 'Play again',
    }[mode]
    score.hidden = mode === 'ready'
    status.textContent =
      mode === 'over'
        ? 'Game over · ' + Math.floor(distance / 10) + ' points'
        : mode === 'paused'
          ? 'Paused'
          : ''
    cancelAnimationFrame(frame)
    if (mode === 'running') {
      previous = performance.now()
      frame = requestAnimationFrame(tick)
    }
    paint()
  }
  function reset() {
    height = velocity = distance = 0
    // Leave enough time to land before the next jump, even on small screens.
    const first = Math.max(width * 0.62, x + 112)
    obstacles.splice(
      0,
      obstacles.length,
      { x: first, large: true },
      { x: first + Math.max(116, width * 0.4), large: false },
    )
  }
  function run() {
    if (mode === 'running') setMode('paused')
    else {
      if (mode === 'over') reset()
      setMode('running')
    }
  }
  function leap() {
    if (mode !== 'running') run()
    if (height <= 0) velocity = 190
  }
  function tick(now: number) {
    const dt = Math.min((now - previous) / 1000, 0.04)
    previous = now
    const speed = Math.min(
      235,
      Math.max(95, width * 0.3) + distance / 55,
      Math.max(110, width * 0.47),
    )
    const movement = speed * dt
    distance += movement
    velocity -= 520 * dt
    height = Math.max(0, height + velocity * dt)
    if (!height) velocity = 0
    for (const o of obstacles) {
      o.x -= movement
      if (
        o.x + 2 < x + 25 &&
        o.x + (o.large ? 19 : 13) > x + 9 &&
        height < (o.large ? 15 : 12)
      ) {
        best = Math.max(best, Math.floor(distance / 10))
        try {
          localStorage.setItem('kb-dino-best', String(best))
        } catch {}
        setMode('over')
        return
      }
    }
    if (obstacles[0].x < -24) {
      obstacles.shift()
      const last = obstacles[obstacles.length - 1]
      obstacles.push({
        x: Math.max(width + 3, last.x + speed * (1.12 + Math.random() * 0.55)),
        large: Math.random() > 0.45,
      })
    }
    paint()
    frame = requestAnimationFrame(tick)
  }
  function pause() {
    if (mode === 'running') setMode('paused')
  }
  new ResizeObserver(() => {
    const w = Math.round((track.offsetWidth * 78) / track.offsetHeight)
    if (!w || w === width) return
    const old = width
    canvas.width = width = w
    canvas.height = 78
    x = width * 0.135
    if (!old || mode === 'ready') reset()
    else for (const o of obstacles) o.x *= width / old
    paint()
  }).observe(track)
  play.onclick = () => {
    run()
    jump.focus({ preventScroll: true })
  }
  jump.onclick = leap
  track.parentElement!.addEventListener('click', (event) => {
    if (mode === 'running' && !(event.target as Element).closest('a,button'))
      leap()
  })
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      pause()
      return
    }
    if (e.code !== 'Space' && e.code !== 'ArrowUp') return
    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      track.getBoundingClientRect().bottom < 100
    )
      return
    if (
      e.target !== jump &&
      e.target !== document.body &&
      e.target !== document.documentElement
    )
      return
    e.preventDefault()
    if (!e.repeat) leap()
  })
  window.addEventListener('blur', pause)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause()
  })
  new IntersectionObserver(
    (entries) => {
      if (entries[0].intersectionRatio < 0.55) pause()
    },
    { threshold: 0.55 },
  ).observe(track)
}
