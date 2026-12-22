import './products.css'

type Product = {
  tab: string
  name: string
  about: string
  materials: string[]
  steps: string[]
  care: string
}

export const products: Record<string, Product> = {
  bookmark: {
    tab: 'Bookmark',
    name: 'Patta Bookmark',
    about:
      'A real spinach leaf, pressed flat and sealed on a card with a hand-tied tassel. Patta means leaf in Hindi.',
    materials: [
      'Outer spinach leaves without tears or spots',
      'Heavy books and kitchen paper',
      'Cream card stock',
      'White craft glue and a small brush',
      'Self-adhesive laminating sheets',
      'Hole punch and a brass eyelet',
      'Green cotton thread and one bead',
      'Scissors and a fine pen',
    ],
    steps: [
      'Pick outer leaves and pat them completely dry.',
      'Lay them between kitchen paper inside a heavy book for one to two weeks. Change the paper after two days.',
      'Glue one dry leaf to the card and write the name underneath.',
      'Cover both sides with laminating sheet, punch the hole and tie the tassel.',
    ],
    care: 'Keep it out of strong sun so the green fades slowly.',
  },
  magsafe: {
    tab: 'Phone charm',
    name: 'Snap Leaf MagSafe charm',
    about:
      'A pressed leaf under clear resin, on a disc that snaps to the back of a MagSafe phone and lifts off again.',
    materials: [
      'Small pressed spinach leaves',
      'Round wooden or acrylic blank, 58 mm',
      'Ring of magnets made for MagSafe accessories, not the thin metal sticker',
      'Cream card cut to a circle',
      'Clear UV resin and a UV lamp',
      'Gold paint pen for the rim',
      'Gloves, tweezers and a toothpick',
    ],
    steps: [
      'Paint the disc and glue the card circle to its face.',
      'Set a dry leaf in place with tweezers.',
      'An adult pours a thin layer of resin, pops bubbles with the toothpick and cures it under the lamp.',
      'Fix the magnet ring to the back, then test that it holds on the phone.',
    ],
    care: 'Resin needs an adult, gloves and fresh air. Keep magnets away from bank cards and pacemakers.',
  },
  magnets: {
    tab: 'Fridge magnets',
    name: 'Harvest Magnets',
    about:
      'A set of four: a sealed leaf, a leaf cut-out, a tiny potted sprout and the dinosaur from our game.',
    materials: [
      'Pressed spinach leaves',
      'Air-dry clay',
      'Round and square wooden blanks',
      'Craft magnets and strong glue',
      'Acrylic paint in green, cream and terracotta',
      'Clear water-based varnish',
      'Cardboard for backing the leaf shapes',
    ],
    steps: [
      'Shape the pot and the dinosaur squares from clay and let them dry overnight.',
      'Paint them, then glue pressed leaves to cardboard and trim around each one.',
      'Brush varnish over the leaves in two thin coats.',
      'Glue a magnet to the back of each piece and let it set.',
    ],
    care: 'Small magnets are dangerous if swallowed. Keep them away from young children.',
  },
}

const crops = [
  ['Spinach', 'Likes cool weather. Pick the outer leaves first.'],
  ['Lettuce', 'Soft leaves that grow quickly in a shallow tank.'],
  ['Mint', 'Grows roots easily from a cutting stood in water.'],
  ['Coriander', 'Sow the split seeds, then harvest the leafy stems.'],
]

export const growing = `
<section id="hydroponics" class="part-of-project">
  <div class="section-intro">
    <h2>Grown in water</h2>
    <p>Hydroponics means growing plants without soil. The roots sit in water that carries the nutrients, and a floating board or net pot holds each plant up.</p>
  </div>
  <img class="tank" src="./products/tank.webp" loading="lazy" width="1600" height="940" alt="A hydroponic tank with spinach, lettuce, mint and coriander. Their roots hang from net pots into the water.">
  <ul class="crops">
    ${crops
      .map(([name, text]) => `<li><h3>${name}</h3><p>${text}</p></li>`)
      .join('')}
  </ul>
  <a class="study-link" href="?plant=spinach">Explore our spinach in 3D <i data-lucide="arrow-up-right"></i></a>
</section>`

const tabs = Object.entries(products)
  .map(
    ([id, p], i) =>
      `<button role="tab" id="tab-${id}" data-product="${id}" aria-controls="product" aria-selected="${!i}" tabindex="${i ? -1 : 0}">
        <img src="./products/${id}.webp" alt="" width="64" height="64" loading="lazy">${p.tab}
      </button>`,
  )
  .join('')

export const selling = `
<section id="products">
  <div class="part-of-project">
    <div class="section-intro">
      <h2>What we are selling</h2>
      <p>Three things made from our spinach harvest for the Kaushal Mela. These 3D models show our designs. Each handmade one will look a little different.</p>
    </div>
    <div class="product-tabs" role="tablist" aria-label="Products">${tabs}</div>
    <div id="product" role="tabpanel">
      <div class="showcase">
        <div class="turntable">
          <img class="poster" alt="">
          <canvas tabindex="0" hidden></canvas>
        </div>
        <div class="turn-actions">
          <span class="turn-hint" hidden>Drag or use arrow keys to turn</span>
          <button id="snap" hidden aria-pressed="false">Lift it off the phone</button>
        </div>
      </div>
      <div class="product-copy"></div>
    </div>
  </div>
</section>`

const making = Object.values(products)
  .map(
    (p, i) => `
  <details name="making"${i ? '' : ' open'}>
    <summary><h3>${p.name}</h3><i data-lucide="plus"></i></summary>
    <ol>${p.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
    <p>${p.care}</p>
  </details>`,
  )
  .join('')

export const mission = `
<section id="making">
  <div class="mission">
    <div class="part-of-project">
      <h2>Our mission: save every leaf</h2>
      <p>We want to make something useful and still keep our plants alive.</p>
      <ul>
        <li><i data-lucide="sprout"></i><h3>Pick, don’t pull</h3><p>We take a few outer leaves and leave the centre and roots, so the plant can keep growing.</p></li>
        <li><i data-lucide="recycle"></i><h3>Waste nothing</h3><p>Good leaves can be eaten or pressed. Torn stalks and trimmings go into compost.</p></li>
        <li><i data-lucide="droplets"></i><h3>Save water</h3><p>The tank holds water around the roots and we top it up, so much less drains away than in open soil.</p></li>
      </ul>
    </div>
  </div>
  <div class="part-of-project making-steps">
    <div class="section-intro">
      <h2>How we will make them</h2>
      <p>Start pressing leaves first. They need one to two weeks to dry.</p>
    </div>
    <div>${making}</div>
  </div>
</section>`

export function startProducts() {
  const section = document.querySelector<HTMLElement>('#products')!
  const panel = section.querySelector<HTMLElement>('#product')!
  const copy = panel.querySelector<HTMLElement>('.product-copy')!
  const poster = panel.querySelector<HTMLImageElement>('.poster')!
  const canvas = panel.querySelector('canvas')!
  const snap = panel.querySelector<HTMLButtonElement>('#snap')!
  const hint = panel.querySelector<HTMLElement>('.turn-hint')!
  const buttons = Array.from(
    section.querySelectorAll<HTMLButtonElement>('[data-product]'),
  )
  let current = 'bookmark'
  let stage: import('./showcase').Stage | null = null

  function lifted(off: boolean) {
    snap.setAttribute('aria-pressed', String(off))
    snap.textContent = off ? 'Snap it back on' : 'Lift it off the phone'
    stage?.lift(off)
  }

  function choose(id: string) {
    current = id
    const p = products[id]
    for (const b of buttons) {
      const on = b.dataset.product === id
      b.setAttribute('aria-selected', String(on))
      b.tabIndex = on ? 0 : -1
    }
    panel.setAttribute('aria-labelledby', 'tab-' + id)
    poster.src = `./products/${id}.webp`
    poster.alt = `Model of the ${p.name}`
    canvas.setAttribute(
      'aria-label',
      `3D model of the ${p.name}. Use arrow keys to turn it.`,
    )
    copy.innerHTML = `
      <h3>${p.name}</h3>
      <p>${p.about}</p>
      <h4>Materials</h4>
      <ul>${p.materials.map((m) => `<li>${m}</li>`).join('')}</ul>`
    lifted(false)
    snap.hidden = !stage || id !== 'magsafe'
    void stage?.show(id)
  }

  buttons.forEach((b, i) => {
    b.addEventListener('click', () => choose(b.dataset.product!))
    b.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
      if (!step) return
      e.preventDefault()
      const next = buttons[(i + step + buttons.length) % buttons.length]
      next.focus()
      choose(next.dataset.product!)
    })
  })
  snap.addEventListener('click', () =>
    lifted(snap.getAttribute('aria-pressed') !== 'true'),
  )
  choose(current)

  // The 3D library is large, so it loads only when the products come near.
  // Without WebGL the rendered pictures stay in place.
  const near = new IntersectionObserver(
    async ([entry]) => {
      if (!entry.isIntersecting) return
      near.disconnect()
      const { showcase } = await import('./showcase')
      stage = showcase(canvas, (ready) => {
        canvas.hidden = !ready
        poster.hidden = ready
        hint.hidden = !ready
        snap.hidden = !ready || current !== 'magsafe'
      })
      void stage?.show(current)
    },
    { rootMargin: '500px' },
  )
  near.observe(section)
}
