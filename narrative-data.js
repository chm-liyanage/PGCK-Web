'use strict';

const EPOCHS = [
  {
    id: 'anuradhapura',
    title: 'Anuradhapura Kingdom',
    span: '377 BCE – 1017 CE',
    featuredId: 'ruwanwelisaya',
    narrative: [
      'For more than fourteen centuries, Anuradhapura stood as one of the most sophisticated hydraulic civilizations of the ancient world. Monarchs engineered vast interconnected reservoirs and sluice-gate canals that transformed the arid northern plains into fertile agricultural heartlands.',
      'Out of this prosperity rose colossal brick stupas, monastic universities, and stone-pillared assembly halls whose serene geometry established the foundational grammar of Sri Lankan sacred architecture.'
    ],
    hallmarks: [
      'Gravity-fed hydraulic reservoirs (wewa) and bisokotuwa valve-pit sluice engineering',
      'Monumental hemispherical brick stupas built on layered quartz and clay foundations',
      'Early stone-carved moonstones, guardstones, and monastic hospital complexes'
    ],
    siteIds: ['ruwanwelisaya', 'sri-pada']
  },
  {
    id: 'sigiriya-sanctuaries',
    title: 'Sigiriya & Rock Sanctuaries',
    span: '1st Century BCE – 5th Century CE',
    featuredId: 'sigiriya',
    narrative: [
      'During the classical dry-zone era, royal architects and monastic artisans mastered the art of integrating human habitation directly into towering granite monoliths and natural rock overhangs.',
      'From the symmetrical water gardens and fresco galleries of Sigiriya to the drip-ledged painted caverns of Dambulla, this epoch fused defensive topography with luminous mineral-pigment art.'
    ],
    hallmarks: [
      'Symmetrical axial water gardens with pressurized subterranean limestone fountains',
      'Protective drip-ledges (kataram) chiselled into sheer cliff faces to shelter cave interiors',
      'Enduring mineral-pigment murals painted onto multi-layered lime plaster'
    ],
    siteIds: ['sigiriya', 'dambulla']
  },
  {
    id: 'polonnaruwa',
    title: 'Polonnaruwa & Medieval Citadels',
    span: '11th – 13th Century CE',
    featuredId: 'gal-vihara',
    narrative: [
      'Following the shift of the royal capital to Polonnaruwa and later to defensible rock citadels like Yapahuwa, Sri Lankan sculpture and stonework achieved extraordinary refinement and expressive poise.',
      'Master stonecutters carved colossal figures directly from living veins of banded granite while royal builders adorned elevated fortress stairways with intricate reliefs of musicians, dancers, and guardian lions.'
    ],
    hallmarks: [
      'Monumental living-rock sculpture harmonizing natural granite striations with carved drapery',
      'Fortified citadel planning combining double moats, ramparts, and ceremonial staircases',
      'Cosmopolitan artistic synthesis blending classical island proportion with Pandyan detailing'
    ],
    siteIds: ['gal-vihara', 'yapahuwa']
  },
  {
    id: 'kandyan-maritime',
    title: 'Kandyan Court & Maritime Bastions',
    span: '16th – 18th Century CE',
    featuredId: 'tooth-relic',
    narrative: [
      'As European maritime powers fortified coastal trading ports with coral-stone bastions, the highland Kingdom of Kandy preserved an autonomous court culture celebrated for carved timber sanctuaries and ceremonial pageantry.',
      'Across the island—from the gilded pavilions of Kandy and the golden Gopuram towers of Nallur to the colonnaded streets of Galle Fort—this era produced a rich mosaic of sacred and coastal architecture.'
    ],
    hallmarks: [
      'Double-pitched Kandyan timber roofs, lacquered columns, and octagonal palace pavilions',
      'Star-shaped coastal bastions built from local coral stone, granite, and breathable lime mortar',
      'Institutionalized nocturnal processions and grand temple chariot festivals'
    ],
    siteIds: ['tooth-relic', 'galle-fort', 'esala-perahera', 'nallur']
  },
  {
    id: 'highland-living-craft',
    title: 'Highland Engineering & Living Craft',
    span: '19th Century – Present',
    featuredId: 'nine-arch',
    narrative: [
      'In the misty central highlands, nineteenth- and early twentieth-century masonry infrastructure demonstrated how local builders adapted stone and brick engineering to dramatic mountain terrain.',
      'Simultaneously, hereditary dance schools, silversmith guilds, and community custodians have safeguarded Sri Lanka’s intangible traditions—ensuring that classical rhythms and regalia remain vibrantly alive today.'
    ],
    hallmarks: [
      'Pure stone-and-brick curved railway viaducts engineered without structural steel',
      'Hand-forged silver Ves regalia and hereditary classical dance conservatories',
      'Modern community-led digital archiving and sustainable site stewardship'
    ],
    siteIds: ['nine-arch', 'kandyan-dance']
  }
];

const FOLKLORE_CHRONICLES = [
  {
    id: 'citadel-clouds',
    title: 'The Citadel in the Clouds',
    region: 'Cultural Triangle',
    lineage: 'Royal Legend',
    bannerRecordId: 'sigiriya',
    paragraphs: [
      'Long before travelers climbed the iron stairs of Sigiriya, village elders spoke of a palace suspended between earth and monsoon clouds—a fortress where King Kashyapa sought to mirror Alakamanda, the celestial abode of Kuvera, the mythic lord of wealth.',
      'According to oral memory, the colossal brick lion that once guarded the northern terrace was not merely a royal emblem, but a threshold between the mortal plains and the sky kingdom. To pass between its granite paws was to step into a realm where stone fountains sang whenever the northern winds gathered rain.',
      'Even after the citadel fell silent, pilgrims and wandering poets returned to the Mirror Wall, leaving behind delicate verses addressed to the painted figures above—turning royal stone into one of the world’s earliest galleries of shared human memory.'
    ],
    motifs: [
      {
        name: 'The Lion Threshold',
        meaning: 'Symbolizes royal sovereignty, fearless guardianship, and the ceremonial passage from the earthly realm into an elevated sanctuary.'
      },
      {
        name: 'Celestial Water Gardens',
        meaning: 'Reflects the ancient ideal of cosmic harmony, where engineered water channels mirror the symmetry of the heavens.'
      },
      {
        name: 'The Mirror Wall',
        meaning: 'Represents living collective memory—a polished lime surface transformed by centuries of ordinary voices into a democratic literary archive.'
      }
    ]
  },
  {
    id: 'weaver-tambapanni',
    title: 'The Weaver of Tambapanni',
    region: 'North Western Coast',
    lineage: 'Ancestral Textile Lore',
    bannerRecordId: 'kandyan-dance',
    paragraphs: [
      'In the earliest island chronicles, when seafarers first stepped onto the copper-colored sands of Tambapanni, they encountered Kuveni seated beneath a spreading tree, spinning fine cotton thread beside a forest pool. From that moment, the rhythm of the spindle became woven into the island’s founding memory.',
      'Across generations, highland and coastal weavers preserved intricate geometric motifs—stylized birds, sacred lotuses, and interlocking diamonds—dyed with bark, roots, and mineral earths. Each cloth carried silent codes of kinship, harvest gratitude, and ceremonial honor.',
      'Today, traditional handloom ateliers keep those ancestral patterns alive, proving that fragile cotton fibers can carry cultural identity just as enduringly as carved granite.'
    ],
    motifs: [
      {
        name: 'The Copper Sands',
        meaning: 'Evokes Tambapanni—the poetic ancient name for the island’s shore, symbolizing arrival, fertile earth, and maritime crossroads.'
      },
      {
        name: 'The Spindle & Loom',
        meaning: 'Embodies creative continuity, tying together botanical dye knowledge, mathematical pattern memory, and household artistry.'
      },
      {
        name: 'Interlocking Lotus',
        meaning: 'A timeless textile emblem representing purity, renewal, and the unbroken cycle of seasonal abundance.'
      }
    ]
  },
  {
    id: 'masks-ambalangoda',
    title: 'The Eighteen Masks of Ambalangoda',
    region: 'Southern Coast',
    lineage: 'Ritual Performance Craft',
    bannerRecordId: 'esala-perahera',
    paragraphs: [
      'Along the southern coast, master carvers harvest buoyant kaduru timber from marshlands, seasoning the pale wood in hearth smoke before releasing expressive characters from within the grain. These masks belong to Kolam and Sanni—nocturnal storytelling rituals blending satire, dance, and communal healing.',
      'Under the flicker of oil torches, performers wearing painted wooden visages enact the eighteen classic afflictions and village archetypes, transforming fear into laughter and restoring social balance before dawn breaks over the Indian Ocean.',
      'Every pigment—crushed yellow orpiment, lampblack, and cinnabar red—is sealed with natural resin oil, preserving a theatrical language where woodcarving, drumming, and folklore speak as one.'
    ],
    motifs: [
      {
        name: 'Kaduru Timber',
        meaning: 'Chosen for its feather-light strength, allowing dancers to perform intricate nocturnal choreography for hours without fatigue.'
      },
      {
        name: 'The Cobra Crest',
        meaning: 'A protective guardian motif carved above royal and mythic masks, signifying vigilance and mastery over unseen forces.'
      },
      {
        name: 'Torchlight Satire',
        meaning: 'Uses humor and theatrical inversion to heal community tensions and pass moral wisdom across generations.'
      }
    ]
  },
  {
    id: 'lamp-peak',
    title: 'The Sacred Lamp of the Peak',
    region: 'Central Highlands',
    lineage: 'Multi-Faith Pilgrimage Lore',
    bannerRecordId: 'sri-pada',
    paragraphs: [
      'When the December skies clear over the central mountains, thousands of pilgrims begin their midnight ascent toward the summit of Sri Pada. Along the steep stone steps, strangers greet one another with gentle blessings, sharing warm tea and soft chanting as the mountain air turns crisp.',
      'Folklore tells of golden butterflies—known as Samanala—that migrate toward the peak each season, guiding travelers upward through the mist. At the crest, every pilgrim rings the summit bell once for each lifetime ascent, sending resonant bronze notes drifting across the cloud forest.',
      'As the first band of amber light breaks the eastern horizon, the mountain casts a razor-sharp triangular shadow across the sea of clouds below—a fleeting optical wonder that has inspired reverence for over two thousand years.'
    ],
    motifs: [
      {
        name: 'The Summit Bell',
        meaning: 'Marks gratitude and safe arrival, uniting individual journeys into a shared acoustic memory echoing across the valley.'
      },
      {
        name: 'The Triangular Shadow',
        meaning: 'An extraordinary dawn phenomenon symbolizing clarity, perspective, and the harmony of nature and sacred geography.'
      },
      {
        name: 'Butterfly Migration',
        meaning: 'Linked to Samanala Kanda, the seasonal flight of butterflies embodies gentle devotion and the cyclical rhythm of the highlands.'
      }
    ]
  }
];
