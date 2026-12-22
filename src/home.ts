import '@fontsource-variable/fraunces/wght-italic.css'
import './home.css'
import {
  createIcons,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Gamepad2,
  Menu,
  X,
  Leaf,
  ScanLine,
  Box,
  ClipboardCheck,
  LibraryBig,
  Sprout,
  Plus,
  Recycle,
  Droplets,
} from 'lucide'
import { plants } from './plants'
import { startRunner } from './runner'
import { growing, selling, mission, startProducts } from './products'

document.body.classList.add('home')
const header = document.querySelector('header')!
const bar = header.querySelector('.bar')!
bar.insertAdjacentHTML(
  'beforeend',
  `
  <nav id="sections" aria-label="Project sections">
    <a href="#aim">Our aim</a>
    <a href="#hydroponics">Hydroponics</a>
    <a href="#products">Products</a>
    <a href="#making">Our mission</a>
    <a href="#how">Scan guide</a>
  </nav>
  <div class="home-actions">
    <a href="#library" class="primary"><i data-lucide="library-big"></i>Plant library</a>
    <button id="menu" aria-label="Toggle section menu" aria-expanded="false" aria-controls="sections"><i data-lucide="menu"></i><i data-lucide="x"></i></button>
  </div>`,
)
const specimenLinks = Object.entries(plants)
  .map(
    ([id, p]) => `
  <a class="specimen-link" href="?plant=${id}">
    <div><img src="./textures/${id}.webp" loading="lazy" alt="" width="480" height="480"></div>
    <h3>${p.name} <i data-lucide="arrow-up-right"></i></h3>
    <em>${p.latin}</em>
  </a>`,
  )
  .join('')
header.insertAdjacentHTML(
  'afterend',
  `
<main id="project">
  <section id="introduction" aria-labelledby="project-title">
    <div class="valley" aria-hidden="true"></div>
    <div class="hero-copy">
      <div class="kicker"><i data-lucide="sprout"></i> School botany project</div>
      <h1 id="project-title">Kaushal <em>Bodh</em></h1>
      <p>Our school project connects real plants to interactive 3D models. Scan a plant’s QR code to explore its parts and discover what it needs to grow.</p>
      <div class="hero-actions">
        <a href="#library" class="primary">Explore plants <i data-lucide="arrow-right"></i></a>
        <button id="play" aria-controls="track"><i data-lucide="gamepad-2"></i><span>Play Dino Run</span></button>
      </div>
    </div>
    <div id="track" role="group" aria-label="Dino Run">
      <canvas aria-hidden="true"></canvas>
      <button id="jump" aria-label="Jump over mushrooms. Press Space, arrow up or tap to jump."></button>
      <div class="runner-hint"><span class="keyboard"><kbd>Space</kbd> to jump</span><span class="touch">Tap to jump</span></div>
      <output id="game-status" aria-live="polite"></output>
      <div id="score" hidden></div>
    </div>
  </section>
  <section id="aim" class="part-of-project">
    <div class="aim-art">
      <a href="?plant=golden-pothos" aria-label="Explore the golden pothos model">
        <img src="./textures/golden-pothos.webp" alt="Golden pothos in a terracotta pot" width="500" height="500">
        <span class="part-label leaf-label">Leaf</span>
        <span class="part-label soil-label">Soil</span>
      </a>
    </div>
    <div class="purpose">
      <div class="kicker">About the project</div>
      <h2>Our aim</h2>
      <p>We want to learn how to care for plants by observing them closely, and to use what we grow without wasting it. A drooping leaf might make us reach for the watering can. But what if the soil is already wet?</p>
      <p>Kaushal Bodh helps us investigate. We can identify parts of a plant, record the conditions around it and compare our observations with what that species needs.</p>
      <a class="study-link" href="?plant=spinach#analysis">Read our spinach study <i data-lucide="arrow-up-right"></i></a>
    </div>
  </section>
  ${growing}
  ${selling}
  ${mission}
  <section id="how">
    <div class="part-of-project">
      <div class="kicker">Using the website</div>
      <h2>How it works</h2>
      <ol>
        <li><i data-lucide="scan-line"></i><h3>Find your plant</h3><p>Scan the tag beside a plant with your phone camera or choose a plant from the library. Each tag opens that plant’s page.</p></li>
        <li><i data-lucide="box"></i><h3>Explore in 3D</h3><p>Drag to turn the model, then tap a leaf. Find the midrib and follow its branching veins on a real leaf.</p></li>
        <li><i data-lucide="clipboard-check"></i><h3>Compare conditions</h3><p>Open <b>Sample data</b> to enter your observations. Check light, moisture, temperature and soil pH against the care guide.</p></li>
      </ol>
      <p class="tag-note"><i data-lucide="leaf"></i><span>Making a tag for your plant? Select <b>Get QR code</b> on its page. The code stores a link to your saved readings. Print a new tag when you change them.</span></p>
    </div>
  </section>
  <section id="library" class="part-of-project">
    <div class="kicker">Interactive field guide</div>
    <h2>Plant library</h2>
    <div class="specimen-list">${specimenLinks}</div>
  </section>
</main>
<footer><div><a class="brand" href="#introduction"><img src="./mark.svg" alt="">Kaushal Bodh</a><a href="#introduction">Back to top <i data-lucide="arrow-up"></i></a></div></footer>`,
)

createIcons({
  icons: {
    ArrowRight,
    ArrowUpRight,
    ArrowUp,
    Gamepad2,
    Menu,
    X,
    Leaf,
    ScanLine,
    Box,
    ClipboardCheck,
    LibraryBig,
    Sprout,
    Plus,
    Recycle,
    Droplets,
  },
})
const menu = document.querySelector('#menu')!
function showMenu(open: boolean) {
  menu.setAttribute('aria-expanded', String(open))
  header.classList.toggle('menu-open', open)
}
menu.addEventListener('click', () =>
  showMenu(!header.classList.contains('menu-open')),
)
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target as Node)) showMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && header.classList.contains('menu-open')) {
    showMenu(false)
    ;(menu as HTMLButtonElement).focus()
  }
})
const navLinks = Array.from(
  header.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
)
function highlight() {
  const current = navLinks
    .filter(
      (a) =>
        document.querySelector(a.hash)!.getBoundingClientRect().top <=
        header.offsetHeight + 50,
    )
    .pop()
  for (const a of navLinks) {
    if (a === current) a.setAttribute('aria-current', 'location')
    else a.removeAttribute('aria-current')
  }
}
window.addEventListener('scroll', highlight, { passive: true })
startProducts()
if (location.hash)
  document.getElementById(location.hash.slice(1))?.scrollIntoView()
highlight()
startRunner()
