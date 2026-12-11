export type CategoryId =
  | 'rawat'
  | 'endgame'
  | 'oculus'
  | 'archon'
  | 'story'
  | 'wq-main'
  | 'wq-sub'

export type TabId = 'all' | CategoryId | 'terms'

export type Service = {
  id: string
  name: string
  price: number
  category: CategoryId
  group: string
  /** When set, the item is ordered per unit with a stepper. */
  unit?: string
  max?: number
  note?: string
  /** Banner image for the card this service belongs to, e.g. '/images/aq-mondstadt.png'. */
  image?: string
}

export const CATEGORIES: { id: CategoryId; label: string; description: string }[] = [
  { id: 'rawat', label: 'Rawat Akun', description: 'Daily, resin, dan perawatan rutin. Tidak berlaku diskon Grand Opening.' },
  { id: 'endgame', label: 'Endgame', description: 'Spiral Abyss dan Imaginarium Theater.' },
  { id: 'oculus', label: 'Oculus & Monument', description: 'Eksplorasi oculus, sigil, dan level monumen regional.' },
  { id: 'archon', label: 'Archon Quest', description: 'Tarif dari progres awal (0%) per region.' },
  { id: 'story', label: 'Story & Achievement', description: 'Story quest karakter, hangout, dan achievement.' },
  { id: 'wq-main', label: 'World Quest Main', description: 'World quest utama tiap region.' },
  { id: 'wq-sub', label: 'World Quest Sub-Region', description: 'Dragonspine, The Chasm, Enkanomiya, dan sub-region lain.' },
]

export const TABS: { id: TabId; label: string }[] = [
  { id: 'all', label: 'Semua' },
  ...CATEGORIES.map((c) => ({ id: c.id as TabId, label: c.label })),
  { id: 'terms', label: 'S&K & Promo' },
]

type Entry = [name: string, price: number, opts?: { unit?: string; max?: number; note?: string }]

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

type GroupInfo = string | { name: string; image?: string }

function group(category: CategoryId, info: GroupInfo, entries: Entry[]): Service[] {
  const { name: groupName, image } = typeof info === 'string' ? { name: info, image: undefined } : info
  return entries.map(([name, price, opts]) => ({
    id: `${category}-${slug(groupName)}-${slug(name)}`,
    name,
    price,
    category,
    group: groupName,
    ...(image ? { image } : {}),
    ...opts,
  }))
}

const each = (unit: string, max?: number) => ({ unit, max })

export const SERVICES: Service[] = [
  ...group('rawat', 'Paket Rawat Akun', [
    ['Daily Commission + Resin Burn (1 Hari)', 5000, each('hari', 30)],
    ['Paket Mingguan (7 Hari)', 30000, { unit: 'paket', note: 'Daily, Resin, Expedition' }],
    ['Paket Bulanan (30 Hari)', 110000, { unit: 'paket', note: 'Daily, Resin, BP, Teapot, Abyss/IT' }],
  ]),

  ...group('endgame', 'Spiral Abyss', [
    ['Spiral Abyss Floor 9 – 11', 10000, each('floor', 3)],
    ['Spiral Abyss Floor 12 (Full Star)', 25000],
    ['Spiral Abyss Full Clear (Floor 9 – 12)', 50000],
  ]),
  ...group('endgame', 'Imaginarium Theater', [
    ['Imaginarium Theater — Easy', 15000],
    ['Imaginarium Theater — Normal', 20000],
    ['Imaginarium Theater — Hard', 25000],
    ['Imaginarium Theater — Visionary Mode', 35000],
  ]),

  ...group('oculus', 'Oculus', [
    ['Anemoculus / Geoculus / Electroculus', 1000, each('biji')],
    ['Anemoculus / Geoculus / Electroculus (Statue Lv. 8+)', 1500, each('biji')],
    ['Dendro / Hydro / Pyro / Luno / Cryoculus', 2000, each('biji')],
    ['Dendro / Hydro / Pyro / Luno / Cryoculus (Statue Lv. 8+)', 3000, each('biji')],
  ]),
  ...group('oculus', 'Sigil', [
    ['Geo Sigil', 500, each('biji')],
    ['All Other Regional Sigils', 1000, each('biji')],
  ]),
  ...group('oculus', 'Sacred Sakura Tree (Inazuma)', [
    ['Sacred Sakura Lv. 1–20', 10000, each('level', 20)],
    ['Sacred Sakura Lv. 21–40', 12000, each('level', 20)],
    ['Sacred Sakura Lv. 41–50', 15000, each('level', 10)],
  ]),
  ...group('oculus', 'Tree of Dreams (Sumeru)', [
    ['Tree of Dreams Lv. 1–40', 17000, each('level', 40)],
    ['Tree of Dreams Lv. 41–50', 20000, each('level', 10)],
  ]),
  ...group('oculus', 'Fountain of Lucine (Fontaine)', [
    ['Fountain of Lucine Lv. 1–35', 15000, each('level', 35)],
    ['Fountain of Lucine Lv. 36–50', 20000, each('level', 15)],
  ]),
  ...group('oculus', 'Tablet of Tona (Natlan)', [
    ['Tablet of Tona Lv. 1–35', 15000, each('level', 35)],
    ['Tablet of Tona Lv. 36–50', 20000, each('level', 15)],
  ]),
  ...group('oculus', 'Frostbearing Tree (Dragonspine)', [
    ['Frostbearing Tree Lv. 1–8', 8000, each('level', 8)],
    ['Frostbearing Tree Lv. 9–12', 10000, each('level', 4)],
  ]),
  ...group('oculus', 'Monumen Sub-Region', [
    ['Lumenstone Adjuvant (The Chasm)', 8000, each('level')],
    ['Rainjade Oblation (Chenyu Vale)', 7500, each('level')],
    ['Amrita Pool (Girdle of the Sands)', 12000, each('level')],
    ['Memory Core (Temple of Space)', 8000, each('level')],
  ]),

  ...group('archon', { name: 'Mondstadt', image: '/images/aq-mondstadt.png' }, [
    ['Mondstadt All Clear (Act I–III)', 40000],
    ['Mondstadt Act I', 15000],
    ['Mondstadt Act II', 15000],
    ['Mondstadt Act III', 15000],
  ]),
  ...group('archon', { name: 'Liyue', image: '/images/aq-liyue.png' }, [
    ['Liyue All Clear (Act I–III)', 45000],
    ['Liyue Act I', 15000],
    ['Liyue Act II', 15000],
    ['Liyue Act III', 15000],
    ['Bough Keeper: Dainsleif', 15000],
    ['We Will Be Reunited', 20000],
    ['Interlude: Shenhe', 25000],
  ]),
  ...group('archon', { name: 'Inazuma', image: '/images/aq-inazuma.png' }, [
    ['Inazuma All Clear (Prelude–Act III)', 80000],
    ['Inazuma Prelude', 15000],
    ['Inazuma Act I', 20000],
    ['Inazuma Act II', 20000],
    ['Inazuma Act III', 25000],
    ['Requiem of the Echoing Depths', 20000],
    ['Interlude: Perilous Trail', 25000],
  ]),
  ...group('archon', { name: 'Sumeru', image: '/images/aq-sumeru.png' }, [
    ['Sumeru All Clear (Act I–V)', 140000],
    ['Sumeru Act I', 25000],
    ['Sumeru Act II', 25000],
    ['Sumeru Act III', 25000],
    ['Sumeru Act IV', 30000],
    ['Sumeru Act V', 35000],
    ['Caribert', 25000],
    ['Interlude: Wanderer', 35000],
  ]),
  ...group('archon', { name: 'Fontaine', image: '/images/aq-fontaine.png' }, [
    ['Fontaine All Clear (Act I–V)', 150000],
    ['Fontaine Act I', 30000],
    ['Fontaine Act II', 30000],
    ['Fontaine Act III', 30000],
    ['Fontaine Act IV', 30000],
    ['Fontaine Act V', 30000],
    ['Bedtime Story', 25000],
  ]),
  ...group('archon', { name: 'Natlan', image: '/images/aq-natlan.png' }, [
    ['Natlan All Clear (Act I–V + Interlude)', 195000],
    ['Natlan Act I', 30000],
    ['Natlan Act II', 35000],
    ['Natlan Act III', 30000],
    ['Natlan Act IV', 45000],
    ['Interlude: All Fires Fuel the Flames', 15000],
    ['Natlan Act V', 40000],
    ['Paralogism', 25000],
    ['A Space and Time for You', 25000],
  ]),
  ...group('archon', { name: 'Nod-Krai', image: '/images/aq-nodkrai.png' }, [
    ['Nod-Krai All Clear (Prelude–Act X)', 360000],
    ['Nod-Krai Prelude', 25000],
    ['Nod-Krai Act I', 40000],
    ['Nod-Krai Act II', 35000],
    ['Nod-Krai Act III', 25000],
    ['Nod-Krai Act IV', 45000],
    ['Nod-Krai Act V', 25000],
    ['Nod-Krai Act VI', 35000],
    ['Nod-Krai Act VII', 35000],
    ['Nod-Krai Act VIII', 40000],
    ['Nod-Krai Act IX', 40000],
    ['Nod-Krai Act X', 50000],
  ]),
  ...group('archon', { name: 'Snezhnaya', image: '/images/aq-snezhnaya.png' }, [
    ['Snezhnaya All Clear (Act I–VI)', 240000],
    ['Snezhnaya Act I', 40000],
    ['Snezhnaya Act II', 45000],
    ['Snezhnaya Act III', 40000],
    ['Snezhnaya Act IV', 40000],
    ['Snezhnaya Act V', 25000],
    ['Snezhnaya Act VI', 50000],
  ]),

  ...group('story', 'Character Story Quest', [
    ['Story Quest (Tanpa Weekly Boss)', 15000, each('quest')],
    ['Story Quest (Dengan Weekly Boss)', 20000, each('quest')],
  ]),
  ...group('story', 'Natlan Tribal Chronicles', [
    ['Tribal Chronicles Act I / II', 5000, each('act')],
    ['Tribal Chronicles Mualani Act II', 7000],
    ['Tribal Chronicles Act III', 15000, each('act')],
    ['Tribal Chronicles Full (Act I–III)', 25000, each('suku')],
    ['Tribal Chronicles Mualani Full (Act I–III)', 27000],
  ]),
  ...group('story', 'Hangout Events', [
    ['Hangout — Per Ending', 3000, each('ending')],
    ['Hangout — Paket 5 Ending', 12000, each('karakter')],
    ['Hangout — Full All Endings (6 Ending)', 15000, each('karakter')],
  ]),
  ...group('story', 'Achievement', [
    ['Wonders of the World', 3000, each('achievement')],
    ['Challenger / Co-op — World Boss', 3000, each('achievement')],
    ['Challenger / Co-op — Weekly Boss', 5000, each('achievement')],
    ['Duelist / Local Legend — Tier 1', 5000, each('legend')],
    ['Duelist / Local Legend — Tier 2', 8000, each('legend')],
    ['Duelist / Local Legend — Tier 3', 10000, each('legend')],
    ['Duelist / Local Legend — Full 3 Tier', 23000, each('legend')],
  ]),

  ...group('wq-main', { name: 'Mondstadt', image: '/images/wq-mondstadt.png' }, [
    ['A Fine Opportunity?', 10000],
    ['Time and Wind', 20000],
    ['Battlefield of Dice, Cats, and Cards', 10000],
    ['Break the Sword Cemetery Seal', 15000],
    ['Equivalent Exchange', 10000],
    ['Every Day a New Adventure', 10000],
  ]),
  ...group('wq-main', { name: 'Liyue', image: '/images/wq-liyue.png' }, [
    ['The Chi of Yore', 25000],
    ['Nine Pillars of Peace', 25000],
    ['Treasure Lost, Treasure Found', 20000],
    ['Trails in Tianqiu', 20000],
    ["The Yaksha's Wish", 15000],
    ['The Tree Who Stands Alone', 15000],
    ['And This Treasure Goes To...', 15000],
    ['Hereafter Full Series', 15000],
    ['A Lone Ship in Guyun', 10000],
  ]),
  ...group('wq-main', { name: 'Inazuma', image: '/images/wq-inazuma.png' }, [
    ['Sacred Sakura Cleansing Ritual', 30000],
    ['Tatara Tales', 30000],
    ["Orobashi's Legacy", 20000],
    ['The Moon-Bathed Deep', 20000],
    ["The Still Water's Flow", 10000],
    ['Seirai Stormchasers', 20000],
    ['Through the Mists', 30000],
    ['Neko Is a Cat', 20000],
    ["Boatman's Task", 35000],
  ]),
  ...group('wq-main', { name: 'Sumeru', image: '/images/wq-sumeru.png' }, [
    ['Aranyaka Part I–IV', 200000],
    ['Aranyaka Full With All Sequels', 250000],
    ['Golden Slumber', 80000],
    ['Old Notes and New Friends', 50000],
    ['The Dirge of Bilqis', 85000],
    ['The Falcon', 20000],
    ['Her Foes Rage Like Great Waters...', 15000],
    ['Khvarena of Good and Evil', 90000],
  ]),
  ...group('wq-main', { name: 'Fontaine', image: '/images/wq-fontaine.png' }, [
    ['Ancient Colors', 50000],
    ['Ann of the Narzissenkreuz', 50000],
    ['Good Stuff, but Terrible Taste', 30000],
    ['Unfinished Comedy', 50000],
    ['In the Wake of Narcissus', 50000],
    ['The Wild Fairy of Erinnyes', 25000],
    ['Questioning Melusine and Answering Machine', 40000],
    ['Fontaine Research Institute Chronicles', 45000],
  ]),
  ...group('wq-main', { name: 'Natlan', image: '/images/wq-natlan.png' }, [
    ['Shadows of the Mountains', 35000],
    ['Between Pledge and Forgettance', 30000],
    ['In the Footsteps of the Chosen of Dragons', 45000],
    ['Tale of Dreams Plucked From Fire', 25000],
    ['Lost Traveler in the Ashen Realm', 40000],
  ]),
  ...group('wq-main', { name: 'Nod-Krai', image: '/images/wq-nodkrai.png' }, [
    ["Polkka Beneath the Moon's Oracle", 45000],
    ['East of the Moon, West of the Sun', 40000],
    ['Colors of Emptiness', 30000],
    ['The Unmanned Vessel Part I–III', 25000],
    ['Beyond Silver and Fine Gold', 25000],
    ["Nightingale's Song", 75000],
    ['Moon Gazing All Clear', 140000],
  ]),
  ...group('wq-main', { name: 'Snezhnaya', image: '/images/wq-snezhnaya.png' }, [
    ['In the Dwelling of Life', 50000],
    ['Hesperides of Love and Hate', 45000],
    ['On One Side a Palace, On the Other a Tomb', 45000],
    ['Her Palace Collapses Into the Blizzard All Clear', 125000],
    ['Mean Streets of the Despicable', 35000],
    ['Snow Giant Trilogy', 35000],
    ['Swords and Secrets Series', 25000],
    ['An Ancient Song of Flowing Crystal and Stone Chests', 35000],
  ]),

  ...group('wq-sub', { name: 'Dragonspine', image: '/images/dragonspine.png' }, [
    ['In the Mountains', 20000],
    ['A Land Entombed', 20000],
    ['Ah, Fresh Meat!', 15000],
    ['Lost in the Snow', 15000],
    ['Low-Temperature Warning', 5000],
    ['The Festering Fang', 20000],
    ['The Great Mountain Survey I & II', 10000, each('quest', 2)],
    ['When the Trail Goes Cold', 5000],
  ]),
  ...group('wq-sub', { name: 'Enkanomiya', image: '/images/enkanomiya.png' }, [
    ['From Dusk to Dawn in Byakuyakoku', 25000],
    ['Collection of Dragons and Snakes', 35000],
    ["Hyperion's Dirge", 25000],
    ["The Phaethons' Syrtos", 10000],
    ['Lotus Eater', 10000],
  ]),
  ...group('wq-sub', { name: 'The Chasm', image: '/images/the-chasm.png' }, [
    ['The Chasm Delvers', 45000],
    ['A Company Vanishing Into the Deep', 10000],
    ["The Chasm's Bounty", 10000],
    ['Undetected Infiltration', 10000],
    ['The Millennial Mountains', 15000],
    ['Hydrological / Mycological / Paleontological Investigation (Paket)', 20000],
    ['Investigation Series (Satuan)', 5000, each('quest', 3)],
    ['The Missing Miner', 5000],
  ]),
  ...group('wq-sub', { name: 'Chenyu Vale', image: '/images/chenyu-vale.png' }, [
    ["Chenyu's Blessings of Sunken Jade", 50000],
    ['A Wangshan Walk to Remember', 25000],
    ['Threefold Expectations', 10000],
    ['The Roaming Abode', 10000],
    ['Silently the Butterfly Crosses the Valley', 10000],
    ['Our Chenyu Vale Trek', 5000],
    ['The Dealing Sands', 5000],
    ['Chili Con Cloudy', 5000],
    ['Qiaoying, the Village of Many Tales', 5000],
    ['Temporary Acclimatization', 5000],
  ]),
  ...group('wq-sub', { name: 'Sea of Bygone Eras', image: '/images/sea-of-bygone-eras.png' }, [
    ['Canticles of Harmony', 50000],
    ['Golden Aqueduct Reconstruction Part I & II', 15000],
    ['Latecoming Homecoming', 10000],
    ['For Yesterday and Tomorrow', 5000],
    ['Where His Life Lies', 5000],
  ]),
  ...group('wq-sub', { name: 'Ancient Sacred Mountain', image: '/images/ancient-sacred-mountain.png' }, [
    ['Path to the Flaming Peaks', 15000],
    ['Chronicler of the Crumbling City', 90000],
  ]),
  ...group('wq-sub', { name: 'Frost Moon', image: '/images/frost-moon.png' }, [
    ['Moon Gazing All Clear (Act I–III: Pioneers, Visitors From the Stars, Project Moongazer)', 140000],
    ['Origin of the Sequence', 10000],
    ['Beneath the Lunar Sea', 10000],
    ['Paket Side Quest Frost Moon (Origin of the Sequence + Beneath the Lunar Sea)', 15000],
  ]),
  ...group('wq-sub', { name: 'Temple of Space', image: '/images/temple-of-space.png' }, [
    ['A Long Day in the Mountains All Clear', 120000],
    ['Submerged Dragon, Soaring Phoenix', 15000],
  ]),
]

export const SERVICE_MAP = new Map(SERVICES.map((s) => [s.id, s]))

export const isDiscountEligible = (s: Service) => s.category !== 'rawat'

export const formatIDR = (n: number) => `IDR ${Math.round(n).toLocaleString('id-ID')}`

export const X_HANDLE = 'Rezrcnw'
export const X_PROFILE_URL = `https://x.com/${X_HANDLE}`
