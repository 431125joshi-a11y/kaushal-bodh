import { metrics, plants } from './plants'
import './study.css'

export const moisture = ['Dry', 'Moist', 'Soggy']
export const targets = ['Moist', '6+ hrs/day', '10–16°C', '6.0–7.0']
export const temperatureCare =
  'Cool weather favors tender leaves. As temperatures rise, give the plant afternoon shade and check the center for a tall flower stalk. Long days also encourage flowering.'
const interpretations = [
  [
    'Water slowly at soil level. Check again below the surface after the water drains.',
    'Keep the soil evenly moist. Check below the surface before watering again.',
    'Pause watering and check that excess water can escape. Roots need air as well as water.',
  ],
  [
    'Growth may be slower in partial shade. Try more morning sun if the weather is cool.',
    'This meets the full-sun target. Offer afternoon shade during hot spells.',
    'Check for heat stress and give the plant afternoon shade if needed.',
  ],
  [
    'Growth may slow in the cold. Protect young plants from severe frost.',
    'Cool conditions favor tender leaves. Continue checking the afternoon temperature.',
    'This is warmer than the preferred range. Watch for a rising central stalk, especially on long days.',
  ],
  [
    'This soil is acidic for spinach. Confirm with a soil test before adding lime.',
    'This pH suits spinach. A separate test is needed to assess soil nutrients.',
    'Check the reading again. Ask for a soil test before adding anything to lower pH.',
  ],
]
export function spinachReadings(values: number[]) {
  return values.map((value, i) => {
    const [min, max] = plants.spinach.ranges[i]
    const state = value < min ? 0 : value > max ? 2 : 1
    return {
      name: metrics[i].title,
      display:
        i === 0
          ? moisture[value]
          : value + (i === 1 && value === 1 ? ' hr/day' : metrics[i].unit),
      status: ['Low', 'Ideal', 'High'][state],
      advice: interpretations[i][state],
      target: targets[i],
    }
  })
}

const sources = [
  [
    'NC State Extension',
    'Botany and reproduction',
    'https://plants.ces.ncsu.edu/plants/spinacia-oleracea/',
  ],
  [
    'Penn State Extension',
    'Temperature, spacing and care',
    'https://extension.psu.edu/growing-spinach-a-cool-season-vegetable',
  ],
  [
    'Clemson Extension',
    'Soil pH and harvest',
    'https://hgic.clemson.edu/factsheet/spinach/',
  ],
  [
    'Utah State University Extension',
    'Germination, water and pests',
    'https://extension.usu.edu/yardandgarden/research/spinach-in-the-garden',
  ],
  [
    'USDA FoodData Central',
    'Raw spinach, food 168462',
    'https://fdc.nal.usda.gov/food-details/168462/nutrients',
  ],
]

export function updateAnalysis(values: number[], manual: boolean) {
  let study = document.getElementById('analysis')
  if (!study) {
    study = document.createElement('section')
    study.id = 'analysis'
    study.setAttribute('aria-label', 'Full spinach analysis')
    document.querySelector('main')!.after(study)
  }
  const rows = spinachReadings(values)
  const hot = values[2] >= 24
  const finding = rows.find((row) => row.status !== 'Ideal')
  const summary = hot
    ? 'Heat is a concern at ' +
      values[2] +
      '°C. Give the plant afternoon shade and check for a tall central stalk. A single warm reading cannot tell you whether flowering has started.'
    : finding
      ? 'Prioritize ' +
        finding.name.toLowerCase() +
        '. Make one change at a time, then record the next reading and any change in the leaves.'
      : 'All four observations meet the growing targets. Look for fresh growth at the center and inspect the backs of leaves for pests.'
  study.innerHTML = `
    <div class="study-tools"><a href="#viewer">↑ Back to the model</a><button class="primary" id="report-print">Print analysis</button></div>
    <section class="sheet">
      <div class="folio"><b>Kaushal Bodh</b> Plant analysis <span>01 / 02</span></div>
      <div class="specimen">
        <div>
          <h2>Spinach</h2>
          <em>Spinacia oleracea</em>
          <p>Spinach is a cool-season annual in the amaranth family (Amaranthaceae). Native to Central Asia and southwestern Siberia, it grows a low circle of leaves called a rosette. We harvest the leaves before the plant flowers.</p>
        </div>
        <img src="./textures/spinach.webp" alt="Spinach with upright young leaves and spreading outer leaves">
      </div>
      <h3>${manual ? 'Your observations' : 'Example observations'}</h3>
      <p class="source-note">${manual ? 'These readings were entered by hand.' : 'These sample values illustrate how to assess a plant. They were not measured on a live specimen.'}</p>
      <div class="comparisons">
        <div class="comparison column-head"><b>Condition</b><b>Observed</b><b>Target</b><b>Interpretation</b></div>
        ${rows.map((r) => `<div class="comparison"><b>${r.name}</b><strong class="${r.status}">${r.display}</strong><span>${r.target}</span><p>${r.advice}</p></div>`).join('')}
      </div>
      <p class="conclusion"><b>What to check next</b> ${summary}</p>
      <h3>Soil and nutrients</h3>
      <p>Fertile loam holds moisture while allowing air to reach the roots. Compost adds organic matter. Nitrogen helps the plant build chlorophyll and proteins for new leaves. Use a soil test to decide whether fertilizer is needed.</p>
      <h3>From seed to harvest</h3>
      <div class="steps">
        <div><h4>Sowing</h4><p>Sow seeds about 1.3 cm deep in loose, fertile soil. Use a pot with drainage holes or a bed rich in organic matter.</p></div>
        <div><h4>Days 7–10</h4><p>Seed leaves often emerge in this period. At 3–4 true leaves, thin plants to about 10–15 cm apart for full-sized leaves.</p></div>
        <div><h4>Days 37–45</h4><p>Many varieties are ready by now. Pick tender outer leaves first. Leave the growing center intact so it can produce more leaves.</p></div>
      </div>
      <p class="source-note">Timing varies with variety and weather. In warm climates, sow during the cooler months. Check the seed packet for local guidance.</p>
    </section>
    <section class="sheet">
      <div class="folio"><b>Kaushal Bodh</b> Spinach <span>02 / 02</span></div>
      <h3>How the plant works</h3>
      <div class="structure">
        <img src="./textures/spinach-detail.webp" alt="A spinach leaf with a pale midrib, smaller branching veins and a long petiole">
        <div>
          <p><b>Roots and crown.</b> A taproot anchors the plant. Smaller roots absorb water and minerals. New leaves emerge from the crown, a short stem at soil level.</p>
          <p><b>Leaf and veins.</b> The petiole connects the blade to the stem. The midrib branches into veins. Xylem carries water and minerals to the leaf. Phloem moves sugars to growing tissues.</p>
          <p><b>Photosynthesis.</b> Chlorophyll captures light. The leaf uses that energy to make sugars from carbon dioxide and water, releasing oxygen. Tiny pores called stomata regulate gas exchange and water loss.</p>
        </div>
      </div>
      <p><b>Flowering and seed.</b> Longer days and heat favor bolting, when the stem lengthens and produces small green flowers. Male and female flowers usually grow on separate plants. Wind carries pollen between them. After fertilization, female flowers form small, one-seeded fruits.</p>
      <h3>Signs to investigate</h3>
      <div class="steps">
        <div><h4>Wilting</h4><p>Feel the soil first. Dry roots need water, while waterlogged roots may lack oxygen. Check drainage before watering.</p></div>
        <div><h4>Curled or marked leaves</h4><p>Look underneath for aphids. Pale winding trails may indicate leaf miners. Check several leaves before deciding on a cause.</p></div>
        <div><h4>Yellow patches</h4><p>Look for gray-purple growth underneath, a sign of possible downy mildew. Improve airflow and water the soil directly.</p></div>
      </div>
      <h3>Nutrition in 100 g of raw leaves</h3>
      <div class="nutrients">${[
        ['23 kcal', 'Energy'],
        ['2.86 g', 'Protein'],
        ['2.2 g', 'Fiber'],
        ['2.71 mg', 'Iron'],
        ['194 µg', 'Folate'],
        ['28.1 mg', 'Vitamin C'],
      ]
        .map(([value, label]) => `<div><b>${value}</b>${label}</div>`)
        .join('')}</div>
      <p class="source-note">USDA reference values. Raw spinach is about 91% water. Rinse leaves under running water before eating.</p>
      <h3>Class observation log</h3>
      <p class="source-note">Check the same plant at the same time each day. Count true leaves and look for a flower stalk.</p>
      <table class="field-log"><thead><tr><th>Date</th><th>Air (°C)</th><th>Soil feel</th><th>Leaf count</th><th>Changes at the center</th></tr></thead>
      <tbody>${'<tr><td></td><td></td><td></td><td></td><td></td></tr>'.repeat(3)}</tbody></table>
      <h3>Sources</h3>
      <div class="references">${sources.map(([name, subject, link]) => `<a href="${link}" target="_blank" rel="noopener"><b>${name}</b> · ${subject}</a>`).join('')}</div>
    </section>`
  document.getElementById('report-print')!.onclick = () => window.print()
}
