'use strict';

const BASE_RECORDS = [
  {
    id: 'sigiriya',
    wikiTitle: 'Sigiriya',
    commonsQuery: 'Sigiriya Lion Rock Sri Lanka',
    title: 'Sigiriya Lion Rock Fortress',
    category: 'Historic Monuments',
    region: 'Cultural Triangle',
    era: '5th Century CE',
    status: 'UNESCO Listed',
    patronage: 'King Kashyapa I (477–495 CE)',
    materials: 'Granite Monolith, Kiln-Fired Brick, Lime Plaster, Mineral Pigments',
    form: 'Elevated Citadel, Symmetrical Hydraulic Water Gardens & Boulder Pavilions',
    continuity: 'Active archaeological park, national monument, and living study in ancient urban hydraulics',
    summary: 'A soaring 200-meter granite citadel crowned by a sky palace, framed by symmetrical water gardens, fresco galleries, and the polished Mirror Wall.',
    significance: [
      'Rising sheer from the central plains of Matale, Sigiriya represents one of the earliest and best-preserved examples of integrated urban planning in Asia. King Kashyapa I transformed the volcanic magma plug into an impregnable royal capital combining defensive ramparts, terraced boulder gardens, and geometric water parterres.',
      'Halfway up the western rock face lies a sheltered gallery housing fifth-century mineral-pigment frescoes painted on lime-plaster. Beneath them runs the Mirror Wall, polished to a porcelain-like sheen where visitors from the sixth to the fourteenth centuries inscribed hundreds of verses of classical poetry.',
      'The site’s subterranean conduit network still powers gravity-fed limestone fountains during the monsoon season, demonstrating a mastery of hydrostatic pressure and landscape architecture that continues to inform modern conservation engineering.'
    ],
    conservation: 'Managed by Sri Lanka’s Central Cultural Fund under UNESCO oversight, ongoing conservation focuses on micro-injection stabilization of delaminating plaster, humidity monitoring inside the fresco pocket, and controlled visitor pathways.'
  },
  {
    id: 'tooth-relic',
    wikiTitle: 'Temple of the Tooth',
    commonsQuery: 'Temple of the Tooth Kandy Sri Lanka',
    title: 'Temple of the Sacred Tooth Relic',
    category: 'Sacred Architecture',
    region: 'Hill Country',
    era: '16th Century CE',
    status: 'UNESCO Listed',
    patronage: 'Kings of the Kandyan Kingdom (Vimaladharmasuriya I & successors)',
    materials: 'Carved Timber, Granite Plinths, Gilded Copper, Ivory & Lacquerwork',
    form: 'Two-Story Royal Palace Sanctuary with Octagonal Library (Pattirippuwa)',
    continuity: 'Daily Thevava ceremonial offerings and focal point of national Buddhist pilgrimage',
    summary: 'The gilded royal sanctuary beside Kandy Lake housing Sri Lanka’s most venerated sacred relic, celebrated for its octagonal pavilion and carved timber halls.',
    significance: [
      'Constructed within the royal palace complex of the last independent Sri Lankan kingdom, the Temple of the Sacred Tooth Relic embodies the pinnacle of Kandyan architectural craft. Its tiered, double-pitched roofs and intricately painted ceilings reflect centuries of royal patronage.',
      'The iconic octagonal Pattirippuwa pavilion, added in the early nineteenth century, originally served as an elevated royal audience balcony and now houses a priceless archive of palm-leaf manuscripts written in classical Pali and Sanskrit.',
      'Beyond its architectural splendor, the sanctuary remains a living ceremonial center where traditional drummers, horn players, and custodians perform three daily ritual services uninterrupted across centuries.'
    ],
    conservation: 'Preservation balances continuous daily pilgrimage with structural protection of historic timber joinery, painted ceiling canvases, and gilded metalwork against highland humidity.'
  },
  {
    id: 'galle-fort',
    wikiTitle: 'Galle Fort',
    commonsQuery: 'Galle Fort lighthouse ramparts Sri Lanka',
    title: 'Galle Dutch Fort & Bastions',
    category: 'Historic Monuments',
    region: 'Southern Coast',
    era: '16th–17th Century CE',
    status: 'UNESCO Listed',
    patronage: 'Portuguese Founders (1588) & Dutch East India Company Expansion (1640s)',
    materials: 'Coral Stone, Granite Masonry, Lime Mortar, Clay Barrel Tiles, Teakwood',
    form: 'Star-Shaped Coastal Bastion Fortress & Grid-Planned Maritime Town',
    continuity: 'Living walled neighborhood of residences, museums, mosques, churches, and artisan studios',
    summary: 'A fortified maritime peninsula where European military engineering meets South Asian coral-stone masonry, colonnaded verandas, and tropical courtyard living.',
    significance: [
      'Originally fortified by the Portuguese and extensively rebuilt by the Dutch East India Company in the seventeenth century, Galle Fort stands as the largest remaining European-built fortress in South Asia. Its fourteen massive bastions were engineered from local coral stone and granite to withstand both naval cannonade and Indian Ocean monsoons.',
      'Inside the ramparts, a rectilinear street grid reveals a distinctive architectural fusion: Dutch gable roofs and deep pillared verandas adapted to tropical airflow through inner courtyards, high ceilings, and hand-molded terracotta tiles.',
      'An ingenious tidal sewage and drainage network built beneath the stone streets used ocean tides to flush the citadel twice daily, showcasing early coastal municipal engineering.'
    ],
    conservation: 'Protected under the Galle Heritage Foundation and UNESCO guidelines, conservation prioritizes breathable lime-mortar repointing on salt-weathered coral ramparts and strict architectural guidelines.'
  },
  {
    id: 'esala-perahera',
    wikiTitle: 'Kandy Esala Perahera',
    commonsQuery: 'Kandy Esala Perahera Sri Lanka',
    title: 'Kandy Esala Perahera',
    category: 'Living Festivals',
    region: 'Hill Country',
    era: 'Ancient–Present',
    status: 'Protected',
    patronage: 'Kandyan Royal Court Tradition & Temple Custodians',
    materials: 'Handwoven Silk Caparisons, Brass Torches, Silver Regalia, Ceremonial Drums',
    form: 'Ten-Night Sacred Processional Pageant & Performing Arts Convergence',
    continuity: 'Held annually in July or August with thousands of hereditary performers and drummers',
    summary: 'One of Asia’s oldest and grandest nocturnal processions, uniting classical dancers, whip-crackers, fire-bearers, and ceremonial tuskers through the streets of Kandy.',
    significance: [
      'Rooted in ancient rituals invoking timely monsoon rains and paying homage to the Sacred Tooth Relic, the Kandy Esala Perahera is a living encyclopedia of Sri Lankan performing arts. Across ten consecutive nights, five historic temples unite in a choreographed procession illuminated by copra-oil torches.',
      'The pageant sustains hereditary guilds of drummers, flute players, and classical dancers whose rhythmic cadences and footwork have been transmitted orally from master to apprentice for generations.',
      'Every textile caparison, brass oil lamp, and silver ornament carried in the procession represents months of specialized artisan labor, linking intangible ceremonial heritage directly to regional craft economies.'
    ],
    conservation: 'Safeguarding the festival centers on supporting traditional artisan guilds, funding youth apprenticeships in classical drumming and dance, and maintaining ethical stewardship of ceremonial traditions.'
  },
  {
    id: 'dambulla',
    wikiTitle: 'Dambulla cave temple',
    commonsQuery: 'Dambulla cave temple murals Sri Lanka',
    title: 'Golden Cave Temple of Dambulla',
    category: 'Sacred Architecture',
    region: 'Cultural Triangle',
    era: '1st Century BCE',
    status: 'UNESCO Listed',
    patronage: 'King Valagamba (1st Century BCE) & Kandyan Monarchs (18th Century CE)',
    materials: 'Natural Granite Caverns, Lime Plaster, Mineral Pigments, Gilded Stucco',
    form: 'Five Interconnected Rock-Cut Monastic Sanctuaries with Drip-Ledge Drainage',
    continuity: 'Continuously active monastic pilgrimage center for more than two millennia',
    summary: 'Five towering granite caverns housing over 150 sculptures and 2,100 square meters of intricate mineral-pigment murals across curving stone ceilings.',
    significance: [
      'Carved beneath a massive overhanging granite outcrop 160 meters above the surrounding plains, the Golden Cave Temple of Dambulla is the largest and best-preserved cave monastery complex in Sri Lanka. Drip ledges chiselled into the rock brow channel monsoon rainwater cleanly away from the sacred interiors.',
      'Inside the five caves, every surface of the undulating granite ceiling is covered in continuous narrative murals painted in rich ochre, vermilion, and lapis-inspired blues, tracing the life of the Buddha alongside royal patronage histories.',
      'The statues—crafted from living rock, brick, and gilded plaster—span multiple artistic eras, offering an uninterrupted visual timeline of Sri Lankan sculptural evolution.'
    ],
    conservation: 'Conservators employ climate-controlled ventilation, non-invasive salt desalination poultices, and strict flash-free lighting protocols to protect the fragile mineral pigments.'
  },
  {
    id: 'gal-vihara',
    wikiTitle: 'Gal Vihara',
    commonsQuery: 'Gal Vihara Polonnaruwa Sri Lanka',
    title: 'Gal Vihara Granite Carvings',
    category: 'Traditional Craftsmanship',
    region: 'Cultural Triangle',
    era: '12th Century CE',
    status: 'UNESCO Listed',
    patronage: 'King Parakramabahu I (1153–1186 CE)',
    materials: 'Single Living Vein of Banded Charnockite Granite',
    form: 'Four Monumental Rock-Cut Sculptures in Seated, Standing, and Reclining Postures',
    continuity: 'Revered pilgrimage shrine and benchmark of South Asian stone sculpture',
    summary: 'Four colossal Buddha images carved directly from a single seamless face of banded granite, celebrated for their serene expression and fluid drapery.',
    significance: [
      'Commissioned during the golden age of Polonnaruwa under King Parakramabahu I, Gal Vihara represents the zenith of Sri Lankan rock-cut sculpture. Master stonecutters worked directly into a single outcrop of hard banded granite, aligning the natural mineral veins with the folds of the monastic robes.',
      'The fourteen-meter reclining figure captures the moment of Parinirvana with extraordinary anatomical subtlety—even the slight indentation of the stone pillow beneath the head is carved to convey weight and stillness.',
      'Beside it stands a seven-meter figure with arms folded across the chest, a rare iconographic posture whose quiet emotional depth continues to captivate art historians worldwide.'
    ],
    conservation: 'A protective canopy shields the carved granite from direct tropical rain and thermal expansion, while periodic distilled-water micro-cleaning controls lichen growth.'
  },
  {
    id: 'ruwanwelisaya',
    wikiTitle: 'Ruwanwelisaya',
    commonsQuery: 'Ruwanwelisaya stupa Anuradhapura Sri Lanka',
    title: 'Ruwanwelisaya Great Stupa',
    category: 'Sacred Architecture',
    region: 'Cultural Triangle',
    era: '140 BCE',
    status: 'UNESCO Listed',
    patronage: 'King Dutugemunu (161–137 BCE)',
    materials: 'Kiln-Fired Brick, Crushed Quartz Foundation, Breathable Lime Plaster, Gilded Spire',
    form: 'Bubble-Shaped Hemispherical Stupa Encircled by an Elephant-Wall Terrace',
    continuity: 'Major living pilgrimage sanctuary illuminating Anuradhapura’s sacred skyline',
    summary: 'A monumental 103-meter whitewashed stupa engineered on a layered stone-and-clay foundation, encircled by hundreds of sculpted stone elephants.',
    significance: [
      'Constructed in 140 BCE by King Dutugemunu, the Ruwanwelisaya Great Stupa was among the tallest structures in the ancient world. Chroniclers record that its foundation was compacted using layers of crushed stone, butter-clay, and iron-ore concrete stamped down by leather-shod elephants.',
      'Its pure hemispherical dome—known in classical treatises as the water-bubble form—rises from three concentric basal terraces, creating a serene geometric silhouette against the dry-zone sky.',
      'The outer retaining wall features a continuous frieze of sculpted elephant forequarters standing shoulder to shoulder, symbolizing royal strength and cosmic stability.'
    ],
    conservation: 'Traditional breathable lime-wash coatings are periodically reapplied to allow internal brick moisture to evaporate safely while protecting the ancient masonry.'
  },
  {
    id: 'kandyan-dance',
    wikiTitle: 'Kandyan dance',
    commonsQuery: 'Kandyan dance Sri Lanka',
    title: 'Classical Kandyan Ves Dance & Regalia',
    category: 'Traditional Craftsmanship',
    region: 'Hill Country',
    era: '16th Century CE',
    status: 'Priority Watch',
    patronage: 'Kandyan Royal Court & Hereditary Kalayatanaya Dance Schools',
    materials: 'Hand-Beaten Silver, Brass, Beaded Breastplates, Pleated White Cotton',
    form: 'Ritualistic & Ceremonial Dance Tradition Paired with Geta Bera Drumming',
    continuity: 'Performed in sacred rituals, state ceremonies, and cultural conservatories',
    summary: 'An athletic classical dance lineage distinguished by its radiant hand-forged silver Ves headdress, intricate drumming rhythms, and sacred Kohomba Kankariya roots.',
    significance: [
      'Originating in the ancient Kohomba Kankariya healing ritual of the central highlands, Kandyan Ves dance evolved into Sri Lanka’s signature classical movement art. Its eighteen foundational vannam compositions translate the grace of peacocks, elephants, and hawks into percussive choreography.',
      'The ceremonial Ves headdress—forged from beaten silver and adorned with trembling bo-leaf pendants—is regarded as sacred regalia, bestowed upon a dancer only after years of rigorous apprenticeship in a formal initiation ceremony.',
      'Accompanied by the double-headed Geta Bera drum, the tradition fuses metalwork, textile pleating, rhythmic mathematics, and physical discipline into a single living art form.'
    ],
    conservation: 'Recognized as a priority intangible heritage tradition, cultural foundations are documenting regional drumming notations and supporting highland silversmiths who hand-forge authentic Ves regalia.'
  },
  {
    id: 'nallur',
    wikiTitle: 'Nallur Kandaswamy temple',
    commonsQuery: 'Nallur Kandaswamy Kovil Jaffna Sri Lanka',
    title: 'Nallur Kandaswamy Kovil',
    category: 'Sacred Architecture',
    region: 'Northern Peninsula',
    era: '10th–18th Century CE',
    status: 'Protected',
    patronage: 'Kingdom of Jaffna Royal Lineage & Community Trustees',
    materials: 'Sculpted Lime Stucco, Granite Columns, Carved Teakwood, Brass',
    form: 'Dravidian Temple Complex with Multi-Tiered Golden Ochre Gopuram',
    continuity: 'Center of northern Tamil Hindu devotion and the 25-day annual chariot festival',
    summary: 'Jaffna’s iconic golden-ochre Dravidian temple complex, renowned for its soaring sculpted Gopuram towers, strict architectural symmetry, and vibrant annual festival.',
    significance: [
      'Standing as the spiritual heart of the Jaffna Peninsula, Nallur Kandaswamy Kovil traces its royal origins to the medieval Kingdom of Jaffna before its eighteenth-century reconstruction. Its towering golden-ochre Gopuram gateways are densely populated with finely modeled stucco deities.',
      'Inside the expansive courtyard, pillared mandapam halls and a sacred stepped bathing tank (Theertham) create a cool, shaded sanctuary engineered for the arid northern climate.',
      'Each August, the twenty-five-day Nallur Festival draws hundreds of thousands of devotees, culminating in the majestic Ther procession where an intricately carved wooden temple chariot is drawn around the outer streets.'
    ],
    conservation: 'Maintained through dedicated community stewardship, preservation focuses on periodic lime-stucco restoration of the sculpted Gopuram facades against coastal salinity.'
  },
  {
    id: 'sri-pada',
    wikiTitle: "Adam's Peak",
    commonsQuery: 'Adams Peak Sri Pada Sri Lanka',
    title: 'Sacred Peak of Sri Pada',
    category: 'Historic Monuments',
    region: 'Hill Country',
    era: 'Ancient–Present',
    status: 'Protected',
    patronage: 'Multi-Faith Pilgrimage Stewardship & Central Highlands Reserve',
    materials: 'Granite Summit, Ancient Iron Anchor Chains, Stone-Cut Pilgrim Steps',
    form: '2,243-Meter Conical Mountain Sanctuary & Illuminated Ascent Pathway',
    continuity: 'Annual dry-season night pilgrimage uniting Buddhist, Hindu, Christian, and Islamic traditions',
    summary: 'A soaring 2,243-meter conical peak revered across four faiths, ascended by thousands of stone steps to witness the dramatic triangular shadow at dawn.',
    significance: [
      'Towering over the cloud forests of the Central Highlands, Sri Pada has served as a beacon for seafarers and pilgrims for over two thousand years. Early travelers, including Ibn Battuta and Marco Polo, documented the iron chains anchored into the sheer granite cliff to aid climbers.',
      'At the summit rests a sacred rock impression venerated simultaneously by Buddhists, Hindus, Muslims, and Christians—making the mountain one of the world’s most enduring monuments to shared spiritual heritage.',
      'During the pilgrimage season from December to May, a ribbon of lights illuminates the 5,500-step ascent through the night as pilgrims climb to greet the sunrise and the peak’s famous pyramidal shadow cast across the clouds.'
    ],
    conservation: 'Designated a UNESCO Central Highlands World Heritage component, conservation balances seasonal pilgrimage access with watershed protection and cloud-forest stewardship.'
  },
  {
    id: 'nine-arch',
    wikiTitle: 'Nine Arch Bridge',
    commonsQuery: 'Nine Arch Bridge Ella Sri Lanka',
    title: 'Demodara Nine Arch Stone Viaduct',
    category: 'Historic Monuments',
    region: 'Hill Country',
    era: '1921 CE',
    status: 'Protected',
    patronage: 'Ceylon Government Railway & Master Builder P. K. Appuhamy',
    materials: 'Cut Granite Blocks, Solid Brick Masonry, Cement Mortar (Zero Steel)',
    form: 'Curved Nine-Span Masonry Railway Viaduct Across a Highland Gorge',
    continuity: 'Fully operational mainline hill-country railway bridge after more than a century',
    summary: 'A graceful 91-meter curved masonry viaduct built entirely of stone, brick, and mortar without a single beam of steel, spanning an emerald highland valley.',
    significance: [
      'Completed in 1921 between Ella and Demodara, the Nine Arch Viaduct is a celebrated triumph of resourceful highland engineering. When structural steel shipments were diverted during World War I, local master builder P. K. Appuhamy led the construction of a pure masonry bridge.',
      'Rising nearly twenty-four meters above the terraced tea gorge on a gentle curve, the nine semicircular arches distribute immense locomotive loads seamlessly down into bedrock piers.',
      'More than a century after its inaugural train crossing, the viaduct remains in active daily railway service, harmoniously integrated into the mist-draped mountain landscape.'
    ],
    conservation: 'Monitored by Sri Lanka Railways and heritage engineers for hillside drainage stability, mortar joint preservation, and safe pedestrian management.'
  },
  {
    id: 'yapahuwa',
    wikiTitle: 'Yapahuwa',
    commonsQuery: 'Yapahuwa rock fortress staircase Sri Lanka',
    title: 'Yapahuwa Citadel & Ornamental Stairway',
    category: 'Historic Monuments',
    region: 'Cultural Triangle',
    era: '13th Century CE',
    status: 'Priority Watch',
    patronage: 'King Bhuvanaikabahu I (1272–1284 CE)',
    materials: 'Chiseled Granite, Gneiss Stonework, Terracotta Reliefs',
    form: 'Steep Granite Citadel with Three-Tiered Ceremonial Staircase & Lion Guardians',
    continuity: 'Protected archaeological sanctuary and emblem of medieval Sri Lankan stone carving',
    summary: 'A dramatic thirteenth-century rock capital famous for its steep ceremonial granite staircase flanked by stylized stone lions, dancers, and floral friezes.',
    significance: [
      'Serving briefly as the royal capital and sanctuary of the Sacred Tooth Relic in the late thirteenth century, Yapahuwa rises ninety meters above the surrounding dry-zone forest behind double moats and ramparts.',
      'Its crowning architectural achievement is the monumental three-tiered granite staircase climbing toward the elevated royal porch. Flanked by fierce, stylized stone lions—whose silhouette appears on Sri Lankan currency—the balustrades are alive with reliefs of musicians and dancers.',
      'Blending classical Sinhalese architectural proportion with South Indian Pandyan decorative vitality, Yapahuwa marks a pivotal transitional chapter in medieval island craftsmanship.'
    ],
    conservation: 'Classified under priority archaeological watch, conservation teams monitor granite exfoliation on the exposed upper reliefs and manage jungle canopy encroachment.'
  }
];
