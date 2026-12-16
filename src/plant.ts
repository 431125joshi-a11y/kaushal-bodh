import {
  createIcons,
  Activity,
  ArrowLeft,
  BookOpen,
  Box,
  Check,
  ChevronDown,
  ChevronRight,
  Download,
  Droplets,
  FlaskConical,
  Flower2,
  Layers,
  Leaf,
  LibraryBig,
  Lightbulb,
  Maximize,
  Minimize,
  Minus,
  Pencil,
  Plus,
  Printer,
  QrCode,
  Rotate3d,
  RotateCcw,
  Signal,
  Sprout,
  Sun,
  Thermometer,
  X,
  Shovel,
  ScanSearch,
} from 'lucide'
import QRCode from 'qrcode'
import { viewer } from './viewer'
import {
  moisture,
  spinachReadings,
  targets,
  temperatureCare,
  updateAnalysis,
} from './spinach'
import { plants, anatomy, metrics, type PlantId } from './plants'

const $ = <T extends HTMLElement = HTMLElement>(s: string) =>
  document.querySelector<T>(s)!
const icon = (name: string) => '<i data-lucide="' + name + '"></i>'
function icons() {
  createIcons({
    icons: {
      Activity,
      ArrowLeft,
      BookOpen,
      Box,
      Check,
      ChevronDown,
      ChevronRight,
      Download,
      Droplets,
      FlaskConical,
      Flower2,
      Layers,
      Leaf,
      LibraryBig,
      Lightbulb,
      Maximize,
      Minimize,
      Minus,
      Pencil,
      Plus,
      Printer,
      QrCode,
      Rotate3d,
      RotateCcw,
      Signal,
      Sprout,
      Sun,
      Thermometer,
      X,
      Shovel,
      ScanSearch,
    },
  })
}
const url = new URL(location.href)
const key = url.searchParams.get('plant') || ''
const id: PlantId = Object.hasOwn(plants, key)
  ? (key as PlantId)
  : 'golden-pothos'
const plant = plants[id]
const spinach = id === 'spinach'
document.title = plant.name + ' · Kaushal Bodh'
const params = url.searchParams.get('readings')?.split(',') || []
let manual =
  params.length === 4 &&
  (!spinach || /^[012]$/.test(params[0])) &&
  params.every((s, i) => /^\d+(\.\d)?$/.test(s) && +s <= metrics[i].max)
let values = manual ? params.map(Number) : plant.sample
const menu = $('#plants'),
  library = $('#library'),
  box = $('#viewer'),
  panel = $('#panel')
const dialog = $<HTMLDialogElement>('dialog')
const model = viewer(box, choose)
let current = '',
  closeup = false,
  selected = ''
const parts: Record<string, string[]> = {
  leaf: ['Leaf', plant.leaf, 'leaf'],
  stem: [spinach ? 'Crown' : 'Stem', plant.stem, 'sprout'],
  soil: ['Soil', plant.soil, 'shovel'],
  ...anatomy,
  ...(spinach
    ? {
        tip: [
          'Tip',
          'The apex is the end opposite the petiole. It can be rounded or pointed, depending on the spinach variety.',
        ],
        blade: ['Blade', plant.leaf],
        petiole: [
          'Petiole',
          'This edible leaf stalk joins the blade to the short stem at the crown. It lifts the blade toward the light.',
        ],
      }
    : {}),
}
$('#identity').innerHTML = `
  <div class="tags"><span>${icon(spinach ? 'leaf' : 'flower-2')}${spinach ? 'Leafy vegetable' : 'Indoor plant'}</span><span>${icon(spinach ? 'sprout' : 'signal')}${spinach ? 'Cool season' : 'Easy care'}</span></div>
  <h1 class="${id === 'heartleaf' ? 'long' : ''}">${plant.name}</h1>
  <div class="latin">${plant.latin}</div><p>${plant.description}</p>
  ${spinach ? '<a class="analysis-link" href="#analysis">' + icon('book-open') + 'Full plant analysis ↓</a>' : ''}`
menu.innerHTML = Object.entries(plants)
  .map(
    ([k, p]) =>
      `<a href="?plant=${k}">${icon('leaf')}${p.name}${k === id ? icon('check') : ''}</a>`,
  )
  .join('')
function toggleMenu(open: boolean) {
  menu.hidden = !open
  library.setAttribute('aria-expanded', String(open))
}
library.onclick = () => toggleMenu(!!menu.hidden)
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('.picker')) toggleMenu(false)
})

function overview() {
  const analysis = spinach ? spinachReadings(values) : undefined
  if (spinach) updateAnalysis(values, manual)
  let tip = 'Your readings are in range. Check the topsoil before watering.'
  const rows = metrics
    .map(({ title, icon: name, unit, low, high }, i) => {
      const [min, max] = plant.ranges[i],
        val = values[i]
      const observation = analysis?.[i]
      const status =
        observation?.status ??
        (val < min ? 'Low' : val > max ? 'High' : 'Ideal')
      if (status !== 'Ideal' && tip.startsWith('Your'))
        tip = observation?.advice ?? (val < min ? low : high)
      return `<div class="reading"><div class="symbol c${i}">${icon(name)}</div><span>${title}</span>
      <b>${observation?.display ?? val + (i === 1 && val === 1 ? ' hr/day' : unit)}</b><span class="status ${status}">${status}</span></div>`
    })
    .join('')
  panel.innerHTML = `<div class="section-heading"><h2>Current conditions</h2>
    <button id="edit" title="Edit readings">${manual ? 'Your readings' : 'Sample data'} ${icon('pencil')}</button></div>
    <div class="readings">${rows}</div><div class="tip">${icon('lightbulb')}<span>${tip}</span></div>`
  $('#edit').onclick = edit
}
function care() {
  const needs = [
    plant.water,
    plant.light,
    spinach
      ? temperatureCare
      : 'Keep in a consistently warm room, away from heaters, air conditioners and cold drafts.',
    plant.soil,
  ]
  panel.innerHTML =
    `<div class="section-heading"><h2>What it needs</h2></div>` +
    metrics
      .map(
        ({ title, icon: name, unit }, i) =>
          `<details ${i === 0 ? 'open' : ''}><summary><span class="symbol c${i}">${icon(name)}</span>${title}<b>${spinach ? targets[i] : plant.ranges[i].join('–') + unit}</b>${icon('chevron-down')}</summary><p>${needs[i]}</p></details>`,
      )
      .join('') +
    (spinach
      ? '<p class="fine">These are preferred growing conditions. Spinach can tolerate some cold and partial shade. Harvest outer leaves first and rinse them before eating.</p>'
      : '<p class="fine">Ranges are approximate care targets. Moisture readings depend on your soil and meter. Keep this plant away from pets and children who might chew the leaves.</p>')
}
function anatomyPanel() {
  const keys = closeup ? Object.keys(anatomy) : ['leaf', 'stem', 'soil']
  panel.innerHTML =
    `<div class="section-heading"><h2>${closeup ? 'Parts of a leaf' : 'Explore the plant'}</h2>
    ${closeup ? '<button class="back">' + icon('arrow-left') + 'Whole plant</button>' : ''}</div>` +
    keys
      .map(
        (
          k,
        ) => `<button class="part ${k === selected ? 'selected' : ''}" data-key="${k}">
      ${icon(parts[k][2] || 'scan-search')}<span>${parts[k][0]}</span>${icon('chevron-right')}</button>
      ${k === selected ? '<p class="part-text">' + parts[k][1] + '</p>' : ''}`,
      )
      .join('') +
    (!closeup && !selected
      ? '<p class="fine">Select a part on the model or open the leaf to see inside its structure.</p>'
      : '')
  for (const b of panel.querySelectorAll<HTMLButtonElement>('.part'))
    b.onclick = () => choose(b.dataset.key!, true)
  if (closeup) $('.back').onclick = () => changeTab('anatomy')
}
function showTab(tab: string) {
  current = tab
  for (const b of document.querySelectorAll<HTMLButtonElement>(
    '.tabs button',
  )) {
    b.setAttribute('aria-pressed', String(b.dataset.tab === tab))
  }
  if (tab === 'overview') overview()
  else if (tab === 'care') care()
  else anatomyPanel()
  const note = $('#part-note')
  note.hidden = !selected
  if (selected) {
    note.innerHTML = `<button aria-label="Close description">${icon('x')}</button><strong>${parts[selected][0]}</strong>${parts[selected][1]}`
    $('#part-note button').onclick = () => {
      selected = ''
      showTab(current)
    }
  }
  for (const node of document.querySelectorAll<HTMLElement>('.marker'))
    node.classList.toggle('active', node.dataset.part === selected)
  icons()
}
function renderModel() {
  model.show(id, closeup)
  $('#mode').innerHTML = closeup
    ? '<button id="whole">' + icon('arrow-left') + 'Whole plant</button>'
    : '<span>' +
      icon('box') +
      (model.interactive ? '3D View' : 'Plant view') +
      '</span>'
  if (closeup) $('#whole').onclick = () => changeTab('anatomy')
}
function changeTab(tab: string) {
  if (closeup) {
    closeup = false
    renderModel()
  }
  selected = ''
  showTab(tab)
}
function choose(part: string, fromList = false) {
  if (selected === part && fromList) {
    selected = ''
    showTab('anatomy')
    return
  }
  if (part === 'leaf') {
    closeup = true
    renderModel()
    selected = 'blade'
    if (fromList && matchMedia('(max-width: 850px)').matches)
      box.scrollIntoView({ block: 'center', behavior: 'smooth' })
  } else selected = part
  showTab('anatomy')
}
for (const b of document.querySelectorAll<HTMLButtonElement>('.tabs button'))
  b.onclick = () => changeTab(b.dataset.tab!)
$('#in').onclick = () => model.scale(1.18)
$('#out').onclick = () => model.scale(1 / 1.18)
$('#reset').onclick = model.reset
function expand() {
  const full = box.classList.toggle('expanded')
  document.body.classList.toggle('locked', full)
  const btn = $('#expand')
  btn.title = full ? 'Exit expanded view' : 'Expand view'
  btn.setAttribute('aria-label', btn.title)
  btn.innerHTML = icon(full ? 'minimize' : 'maximize')
  icons()
}
$('#expand').onclick = expand
document.onkeydown = (e) => {
  if (e.key !== 'Escape' || dialog.open) return
  if (!menu.hidden) toggleMenu(false)
  else if (box.classList.contains('expanded')) expand()
  else if (closeup) changeTab('anatomy')
}

function modal(title: string, content: string) {
  $('.modal').innerHTML =
    `<button class="dismiss" aria-label="Close">${icon('x')}</button><h2 id="dialog-title">${title}</h2>${content}`
  dialog.setAttribute('aria-labelledby', 'dialog-title')
  $('.dismiss').onclick = () => dialog.close()
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close()
  }
  icons()
  dialog.showModal()
}
function save(readings?: number[]) {
  manual = !!readings
  values = readings || plant.sample
  url.hash = location.hash
  if (manual) url.searchParams.set('readings', values.join(','))
  else url.searchParams.delete('readings')
  history.replaceState(null, '', url)
  dialog.close()
  showTab('overview')
}
function edit() {
  modal(
    'Plant readings',
    `<p>These are ${manual ? 'manually entered' : 'example'} readings. Enter your own measurements to include them in the plant link and QR code. No sensors are connected.</p>
    <form>${metrics.map((m, i) => (spinach && i === 0 ? `<label>Soil moisture<select name="m0">${moisture.map((name, n) => `<option value="${n}" ${values[0] === n ? 'selected' : ''}>${name}</option>`).join('')}</select></label>` : `<label>${m.title} ${m.unit ? '(' + m.unit.trim() + ')' : ''}<input name="m${i}" type="number" value="${values[i]}" min="0" max="${m.max}" step="0.1" required></label>`)).join('')}
    <div class="actions"><button type="button" id="restore">Use sample data</button><button class="primary">Save readings</button></div></form>`,
  )
  $('#restore').onclick = () => save()
  $('form').onsubmit = (e) => {
    e.preventDefault()
    save(
      Array.from(
        document.querySelectorAll<HTMLInputElement | HTMLSelectElement>(
          'form input,form select',
        ),
        (input) => Number(input.value),
      ),
    )
  }
}
$('#qr').onclick = async () => {
  const link = new URL(url.pathname, url.origin)
  link.searchParams.set('plant', id)
  if (manual) link.searchParams.set('readings', values.join(','))
  if (['localhost', '127.0.0.1', '0.0.0.0', '[::1]'].includes(link.hostname)) {
    const host = await fetch('/plantlens-lan')
      .then((r) => r.text())
      .catch(() => '')
    if (/^\d+(\.\d+){3}$/.test(host)) link.hostname = host
  }
  const local =
    /^(localhost|127\.|0\.|\[::1\]|192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(
      link.hostname,
    )
  modal(
    'Plant QR code',
    `<div class="qr-card"><strong>${plant.name}</strong><canvas aria-label="QR code for ${plant.name}"></canvas><span>Scan to explore in 3D</span></div>
    <p>${local ? 'For this local demo, keep the server running and scan on the same Wi-Fi. For a permanent tag, open the published site and generate the code there.' : 'Print this tag and place it beside your plant. The code includes ' + (manual ? 'your saved measurements.' : 'the sample data.')}</p>
    <a class="address"></a>
    <div class="actions"><button id="print">${icon('printer')}Print tag</button><button id="download" class="primary">${icon('download')}Download PNG</button></div>`,
  )
  const address = $<HTMLAnchorElement>('.address')
  address.href = address.textContent = link.href
  const qr = $<HTMLCanvasElement>('.qr-card canvas')
  await QRCode.toCanvas(qr, link.href, {
    width: 720,
    margin: 4,
    errorCorrectionLevel: 'M',
    color: { dark: '#123f2a' },
  })
  qr.removeAttribute('style')
  $('#print').onclick = () => window.print()
  $('#download').onclick = () => {
    const tag = document.createElement('canvas')
    tag.width = 800
    tag.height = 944
    const ctx = tag.getContext('2d')!
    ctx.fillStyle = 'white'
    ctx.fillRect(0, 0, 800, 944)
    ctx.drawImage(qr, 40, 112)
    ctx.textAlign = 'center'
    ctx.fillStyle = '#123f2a'
    ctx.font = '600 55px "DM Sans Variable"'
    ctx.fillText(plant.name, 400, 94, 740)
    ctx.font = '38px "DM Sans Variable"'
    ctx.fillText('Scan to explore in 3D', 400, 871)
    const a = document.createElement('a')
    a.href = tag.toDataURL()
    a.download = id + '-tag.png'
    a.click()
  }
}
renderModel()
showTab('overview')
