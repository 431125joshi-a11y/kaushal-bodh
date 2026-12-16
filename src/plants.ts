export const plants = {
  spinach: {
    name: 'Spinach',
    latin: 'Spinacia oleracea',
    description:
      'Spinach grows a circle of edible leaves close to the soil. Cool days keep them tender. Heat and long days can trigger flowering and make the leaves bitter.',
    // Moisture uses a soil feel score (dry, moist, soggy). A percentage would require a calibrated probe.
    sample: [1, 6, 26, 6.5],
    ranges: [
      [1, 1],
      [6, 24],
      [10, 16],
      [6, 7],
    ],
    water:
      'Keep the soil evenly moist. Check just below the surface and water at the base in the morning. Let surplus water drain away.',
    light:
      'Aim for at least six hours of direct sun in cool weather. Spinach can grow in partial shade, especially when afternoons are hot.',
    soil: 'Choose fertile, well-drained loam rich in organic matter. In a pot, use fresh vegetable potting mix and drainage holes. Test the soil before adding fertilizer or changing pH.',
    leaf: 'The broad green blade makes sugars by photosynthesis. Younger leaves grow in the center of the rosette. Outer leaves can be harvested first.',
    stem: 'The crown is a short stem at soil level. The long green stalks are leaf petioles. When spinach bolts, the stem stretches upward and bears flowers.',
  },
  'golden-pothos': {
    name: 'Golden Pothos',
    latin: 'Epipremnum aureum',
    description:
      'A tropical climbing vine with heart-shaped leaves streaked with gold. Its trailing stems and easygoing nature make it a favorite houseplant.',
    sample: [42, 4, 24, 6.2],
    ranges: [
      [30, 60],
      [6, 10],
      [18, 29],
      [6, 7],
    ],
    water:
      'Let the top 2–3 cm of soil dry out before watering. Water thoroughly until the excess drains away.',
    light:
      'Bright, indirect light helps preserve the golden markings. Harsh afternoon sun can scorch the leaves.',
    soil: 'Use a loose potting mix with perlite and orchid bark. Choose a pot with drainage holes to keep the roots aerated.',
    leaf: 'The green areas use light to make sugars. The yellow patches have less chlorophyll, the pigment that captures light.',
    stem: 'The vine carries water and sugars between roots and leaves. Aerial roots grow at the nodes, helping it climb.',
  },
  heartleaf: {
    name: 'Heartleaf Philodendron',
    latin: 'Philodendron hederaceum',
    description:
      'A climbing plant from tropical America. Its glossy green leaves unfurl from narrow sheaths and form long, trailing vines.',
    sample: [39, 6, 23, 6.4],
    ranges: [
      [30, 60],
      [5, 9],
      [18, 28],
      [5.5, 6.5],
    ],
    water:
      'Wait for the top 2–3 cm of soil to dry. Water evenly and empty the saucer once the pot drains.',
    light:
      'Filtered light near a window suits this forest climber. Very little light can lead to long stems with widely spaced leaves.',
    soil: 'A loose, slightly acidic potting mix with bark and perlite holds some moisture while allowing air to reach the roots.',
    leaf: 'Each broad, heart-shaped leaf helps the vine capture filtered light below the forest canopy.',
    stem: 'Flexible stems grow along supports. Each node can produce a leaf and aerial roots that anchor the plant.',
  },
  'peace-lily': {
    name: 'Peace Lily',
    latin: 'Spathiphyllum wallisii',
    description:
      'A rainforest plant with glossy, deeply veined leaves. Its white “flower” is a modified leaf that surrounds a spike of tiny flowers.',
    sample: [32, 7, 25, 6],
    ranges: [
      [40, 65],
      [5, 9],
      [18, 27],
      [5.5, 6.5],
    ],
    water:
      'Keep the soil lightly moist. Water when the surface starts to dry and let excess water drain out.',
    light:
      'Filtered daylight encourages flowering. Keep the leaves away from hot, direct sun.',
    soil: 'Use a moisture-retentive potting mix with added perlite for drainage. The fine roots need both air and moisture.',
    leaf: 'Broad, dark green leaves capture light in the shaded rainforest. Their tapered tips help water run off.',
    stem: 'The true stem is short and close to the soil. The long green stalks you see are petioles that support the leaf blades.',
  },
}
export type PlantId = keyof typeof plants
export const metrics = [
  {
    title: 'Soil moisture',
    icon: 'droplets',
    unit: '%',
    max: 100,
    low: 'Check the topsoil. If it feels dry, water slowly until the pot drains.',
    high: 'Let the soil dry a little and check the drainage holes.',
  },
  {
    title: 'Sunlight',
    icon: 'sun',
    unit: ' hrs/day',
    max: 24,
    low: 'Move closer to a bright window for more indirect light.',
    high: 'Use a sheer curtain or shorten the time under a grow light.',
  },
  {
    title: 'Temperature',
    icon: 'thermometer',
    unit: '°C',
    max: 60,
    low: 'Move away from cold drafts into a warmer room.',
    high: 'Move away from heat sources and hot windows.',
  },
  {
    title: 'Soil pH',
    icon: 'flask-conical',
    unit: '',
    max: 14,
    low: 'The soil may be too acidic. Retest before changing the mix.',
    high: 'The soil may be too alkaline. Retest before changing the mix.',
  },
]
export const anatomy = {
  blade: [
    'Blade',
    'The broad, flat surface captures sunlight. Inside it, cells use light, water and carbon dioxide to make sugars.',
  ],
  midrib: [
    'Midrib',
    'The thick central vein supports the blade and carries water and sugars along the length of the leaf.',
  ],
  veins: [
    'Veins',
    'These branching tubes bring water and minerals to the blade and carry sugars away. They also help the leaf hold its shape.',
  ],
  tip: [
    'Tip',
    'Also called the apex, this pointed end helps rainwater drip off the leaf.',
  ],
  petiole: [
    'Petiole',
    'This stalk joins the blade to the stem. It positions the blade toward the light and connects its veins to the stem.',
  ],
}
