import imgMonsoonNocturne from '../../../assets/images/film_monsoon_nocturne_1797462604051.jpg';
import imgSaltHorizon from '../../../assets/images/film_salt_horizon_1797462603743.jpg';
import imgGlassHouse from '../../../assets/images/film_glass_house_1797462603788.jpg';
import imgVelvetTransit from '../../../assets/images/film_velvet_transit_1797462604935.jpg';
import imgSculptedLoom from '../../../assets/images/film_sculpted_loom_1797462606538.jpg';
import imgArchiveLight from '../../../assets/images/film_archive_light_1797462606527.jpg';

export interface HeroReelTab {
  id: string;
  tabIndex: string;
  tabLabel: string;
  folderTag: string;
  slugline: string;
  title: string;
  formatSpec: string;
  runtime: string;
  laurel: string;
  scriptExcerpt: string;
  stillImage: string;
  stillAlt: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
  category: string;
}

export interface FilmShowcaseItem {
  id: string;
  index: string;
  title: string;
  role: string;
  year: string;
  runtime: string;
  format: string;
  laurel: string;
  synopsis: string;
  directorNote: string;
  credits: { role: string; name: string }[];
  stillImage: string;
  stillAlt: string;
  workflowSteps: { timecode: string; label: string; detail: string }[];
}

export interface CraftTab {
  id: string;
  index: string;
  tabTitle: string;
  heading: string;
  specs: { label: string; description: string }[];
  previewTag: string;
  previewHeadline: string;
  previewCode: string[];
  stillImage: string;
  stillAlt: string;
}

export interface MilestoneMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
  variant: 'wave' | 'laurel' | 'aperture';
}

export interface TestimonialItem {
  id: string;
  studio: string;
  quote: string;
  author: string;
  role: string;
  initials: string;
  filmRef: string;
  theme: 'light' | 'dark';
}

export interface SpecViewerTab {
  id: string;
  label: string;
  filename: string;
  command: string;
  lines: string[];
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  deliverable: string;
  motif: 'orbit' | 'nodes' | 'wave';
}

export const HERO_REEL_TABS: HeroReelTab[] = [
  {
    id: 'feature-reel',
    tabIndex: '01',
    tabLabel: '2026 DIRECTOR REEL',
    folderTag: 'REEL 01 · 35MM ANAMORPHIC',
    slugline: 'EXT. MONSOON ARCHES — TWILIGHT',
    title: 'Nocturne in Monsoon',
    formatSpec: 'ARRI ALEXA 35 · COOKE ANAMORPHIC 2X · 2.39:1',
    runtime: '02:48 MONTAGE',
    laurel: 'MAMI MUMBAI OFFICIAL SELECTION',
    scriptExcerpt:
      'Rain beads along raw concrete arches. A solitary figure pauses beneath amber gallery light as sodium streetlamps bloom into soft optical bokeh.',
    stillImage: imgMonsoonNocturne,
    stillAlt:
      '35mm anamorphic still from Nocturne in Monsoon showing a figure beneath rain-slicked arches',
  },
  {
    id: 'narrative-reel',
    tabIndex: '02',
    tabLabel: 'NARRATIVE & ART-HOUSE',
    folderTag: 'REEL 02 · KODAK VISION3 500T',
    slugline: 'EXT. RANN SALT MERIDIAN — FIRST LIGHT',
    title: 'Salt & Meridian',
    formatSpec: 'ARRIFLEX 435 · PANAVISION PRIMO · 1.85:1',
    runtime: '14:20 SHORT FILM',
    laurel: 'IFFR ROTTERDAM TIGER SHORT NOMINEE',
    scriptExcerpt:
      'Pale dawn mist settles across shallow salt water. The horizon dissolves into warm stone negative space; only a mirrored silhouette moves.',
    stillImage: imgSaltHorizon,
    stillAlt:
      '35mm wide still from Salt and Meridian showing a solitary silhouette reflected in coastal salt flats',
  },
  {
    id: 'commercial-reel',
    tabIndex: '03',
    tabLabel: 'FASHION & CAMPAIGN FILM',
    folderTag: 'REEL 03 · 16MM / MEDIUM FORMAT',
    slugline: 'INT. PLASTER ATELIER — HIGH SKYLIGHT',
    title: 'Thread & Tension',
    formatSpec: 'ARRI 416 PLUS · ZEISS SUPER SPEED · 1.66:1',
    runtime: '03:15 CAMPAIGN FILM',
    laurel: 'BERLIN COMMERCIAL SHORTLIST',
    scriptExcerpt:
      'A single shaft of skylight cuts through undyed raw khadi drapery. Hand-loomed wool meets slow-shutter choreography in near silence.',
    stillImage: imgSculptedLoom,
    stillAlt:
      'Avant-garde fashion film still inside a cavernous plaster atelier with dramatic skylight',
  },
];

export const PARTNER_LOGOS: PartnerLogo[] = [
  { id: 'mubi', name: 'MUBI', category: 'Distributor' },
  { id: 'a24-labs', name: 'A24 LABS', category: 'Development' },
  { id: 'mami', name: 'MAMI MUMBAI', category: 'Festival' },
  { id: 'kodak', name: 'KODAK MOTION', category: 'Stock Partner' },
  { id: 'panavision', name: 'PANAVISION', category: 'Optics' },
  { id: 'kala-pictures', name: 'KALA PICTURES', category: 'Studio' },
  { id: 'sundance', name: 'SUNDANCE INST.', category: 'Fellowship' },
  { id: 'criterion', name: 'CRITERION', category: 'Curation' },
];

export const FILM_SHOWCASE_ITEMS: FilmShowcaseItem[] = [
  {
    id: 'nocturne-in-monsoon',
    index: '01',
    title: 'Nocturne in Monsoon',
    role: 'Writer / Director / Cinematographer',
    year: '2026',
    runtime: '18 MIN',
    format: '35MM · 2.39:1',
    laurel: 'Best Cinematography — MAMI 2026',
    synopsis:
      'An architect returns to South Mumbai during the final week of monsoon, tracing an unspoken correspondence through rain-drenched modernist corridors.',
    directorNote:
      'Shot entirely on Kodak Vision3 500T pushed one stop at twilight with minimal tungsten practicals, preserving raw concrete texture and human stillness.',
    credits: [
      { role: 'Production', name: 'Kala Pictures' },
      { role: 'Director of Photography', name: 'Saachi Sadhwani' },
      { role: 'Colorist', name: 'Rohan Deshmukh (London)' },
      { role: 'Sound Design', name: 'Nadia Varma' },
    ],
    stillImage: imgMonsoonNocturne,
    stillAlt: 'Wide 35mm twilight still from Nocturne in Monsoon under concrete arches',
    workflowSteps: [
      { timecode: '00:01:14:08', label: 'SCENE 04', detail: 'Static 40mm anamorphic master under colonnade' },
      { timecode: '00:06:42:19', label: 'LIGHTING', detail: '2700K tungsten practical interior vs 5600K dusk sky' },
      { timecode: '00:12:09:02', label: 'GRADE', detail: '2383 print emulation LUT · desaturated cyan shadows' },
    ],
  },
  {
    id: 'salt-and-meridian',
    index: '02',
    title: 'Salt & Meridian',
    role: 'Director & DP',
    year: '2025',
    runtime: '14 MIN',
    format: '35MM · 1.85:1',
    laurel: 'IFFR Rotterdam Official Selection',
    synopsis:
      'Across Kutch salt pans at first light, a cartographer documents disappearing tidal markers before the seasonal flood erases them.',
    directorNote:
      'Built around long, unhurried tripod compositions where atmospheric haze and reflected horizon lines replace conventional exposition.',
    credits: [
      { role: 'Production', name: 'Meridian Film Collective' },
      { role: 'Cinematography', name: 'Saachi Sadhwani' },
      { role: '1st AC', name: 'Kabir Malhotra' },
      { role: 'Score', name: 'Ananya Rao' },
    ],
    stillImage: imgSaltHorizon,
    stillAlt: 'Minimalist dawn still from Salt and Meridian over mirrored salt flats',
    workflowSteps: [
      { timecode: '00:02:05:11', label: 'OPTICS', detail: 'Panavision Primo 35mm T1.9 · 1/4 Black Pro-Mist' },
      { timecode: '00:07:31:00', label: 'EXPOSURE', detail: 'Kodak 250D overexposed +2/3 stop for milky highlights' },
      { timecode: '00:11:48:22', label: 'SOUND', detail: 'Binaural coastal wind field recordings' },
    ],
  },
  {
    id: 'the-quiet-room',
    index: '03',
    title: 'The Quiet Room',
    role: 'Director of Photography',
    year: '2025',
    runtime: '22 MIN',
    format: '35MM · 1.66:1',
    laurel: 'Clermont-Ferrand International Competition',
    synopsis:
      'Set over a single afternoon inside an empty sandstone residence, two siblings pack away forty years of family correspondence in silence.',
    directorNote:
      'We relied exclusively on raking natural morning light tracked across lime-plaster walls, letting linen movement pace every cut.',
    credits: [
      { role: 'Director', name: 'Meera Kulkarni' },
      { role: 'Director of Photography', name: 'Saachi Sadhwani' },
      { role: 'Production Design', name: 'Studio Nori' },
      { role: 'Distributor', name: 'MUBI Global' },
    ],
    stillImage: imgGlassHouse,
    stillAlt: 'Sunlit sheer linen curtains billowing inside a warm plaster room from The Quiet Room',
    workflowSteps: [
      { timecode: '00:03:18:04', label: 'NATURAL LIGHT', detail: 'Unbleached muslin bounce + negative fill right' },
      { timecode: '00:09:50:15', label: 'MOVEMENT', detail: 'Slow 6ft fisher dolly track matching breeze cadence' },
      { timecode: '00:18:12:09', label: 'RATIO', detail: 'European 1.66:1 framing emphasizing vertical drapes' },
    ],
  },
  {
    id: 'after-midnight-bandra',
    index: '04',
    title: 'After Midnight, Bandra',
    role: 'Director & Cinematographer',
    year: '2025',
    runtime: '11 MIN',
    format: 'ALEXA 35 · 2.39:1',
    laurel: 'Vimeo Staff Pick Premiere',
    synopsis:
      'A nocturnal essay film filmed through rain-streaked sedan glass, capturing night-shift musicians and empty coastal avenues between 1 AM and dawn.',
    directorNote:
      'Hand-built sodium vapor rig mounted on a vintage Padmini hood kept reflections authentic while wide-open T1.4 primes turned streetlights into tactile halos.',
    credits: [
      { role: 'Production', name: 'Nightshift Films' },
      { role: 'Director / DP', name: 'Saachi Sadhwani' },
      { role: 'Gaffer', name: 'Imran Shaikh' },
      { role: 'Edit', name: 'Devika Nair' },
    ],
    stillImage: imgVelvetTransit,
    stillAlt: 'Nocturnal film still through rain-speckled vintage car window onto lit boulevard',
    workflowSteps: [
      { timecode: '00:00:54:12', label: 'RIGGING', detail: 'Low-mode hood mount · 50mm vintage rehoused prime' },
      { timecode: '00:04:22:06', label: 'SHUTTER', detail: '270° shutter angle for lyrical nocturnal light smear' },
      { timecode: '00:09:40:18', label: 'TEXTURE', detail: 'Custom 35mm halation pass on sodium highlights' },
    ],
  },
  {
    id: 'thread-and-tension',
    index: '05',
    title: 'Thread & Tension',
    role: 'Creative Director & Film Director',
    year: '2024',
    runtime: '03:15',
    format: '16MM · 1.66:1',
    laurel: 'Berlin Commercial — Best Cinematography Nominee',
    synopsis:
      'Commissioned runway film for Atelier Varma examining zero-waste khadi tailoring through architectural light shafts and sculptural stillness.',
    directorNote:
      'Choreographed around a single 40-foot raw silk drape suspended beneath an industrial skylight—every garment silhouette reads like living sculpture.',
    credits: [
      { role: 'Client', name: 'Atelier Varma' },
      { role: 'Director', name: 'Saachi Sadhwani' },
      { role: 'Stylist', name: 'Tara Singhania' },
      { role: 'Lab', name: 'CinelaB London' },
    ],
    stillImage: imgSculptedLoom,
    stillAlt: 'Fashion film still with billowing undyed silk drapery and sculptural wool coat',
    workflowSteps: [
      { timecode: '00:00:28:03', label: 'STOCK', detail: 'Kodak 7219 500T Super 16mm · 48fps overcrank' },
      { timecode: '00:01:44:17', label: 'KEY LIGHT', detail: 'Single overhead 18K HMI through skylight shaft' },
      { timecode: '00:02:51:09', label: 'FINISH', detail: '4K wet-gate scan preserving organic grain' },
    ],
  },
  {
    id: 'silver-gelatin',
    index: '06',
    title: 'Silver Gelatin',
    role: 'Director & Producer',
    year: '2024',
    runtime: '26 MIN',
    format: '35MM / ARCHIVE',
    laurel: 'IDFA Amsterdam Short Doc Selection',
    synopsis:
      'An intimate portrait of Mumbai’s last remaining photochemical film lab technicians keeping 35mm motion-picture processing alive.',
    directorNote:
      'Filmed quietly over six months with a two-person crew, blending tactile close-ups of hand-threaded film reels with oral histories of analog cinema.',
    credits: [
      { role: 'Production', name: 'Archive Cinema Trust' },
      { role: 'Director', name: 'Saachi Sadhwani' },
      { role: 'Sound Recordist', name: 'Farhan Merchant' },
      { role: 'Archive Partner', name: 'Film Heritage Foundation' },
    ],
    stillImage: imgArchiveLight,
    stillAlt: 'Close-up documentary still of matte cinema camera and 35mm film reels on travertine',
    workflowSteps: [
      { timecode: '00:04:10:00', label: 'CAMERA', detail: 'Handheld ARRI Alexa Mini LF + 40mm macro prime' },
      { timecode: '00:13:27:14', label: 'ARCHIVAL', detail: 'Intercut 1978 35mm hand-processed test strips' },
      { timecode: '00:23:05:21', label: 'MASTER', detail: 'DCP 4K XYZ theatrical finish + 35mm answer print' },
    ],
  },
];

export const CRAFT_TABS: CraftTab[] = [
  {
    id: 'direction',
    index: '01',
    tabTitle: 'DIRECTION & VISUAL LANGUAGE',
    heading: 'Narrative Direction',
    specs: [
      {
        label: 'TREATMENT ARCHITECTURE',
        description:
          'Bespoke visual monographs, frame-by-frame mood studies, and tactile lookbooks built before a single frame is shot.',
      },
      {
        label: 'BLOCKING & CHOREOGRAPHY',
        description:
          'Unhurried spatial blocking where architectural light, silence, and camera geometry carry emotional subtext.',
      },
      {
        label: 'CASTING & PERFORMANCE',
        description:
          'Naturalistic rehearsals with both seasoned actors and non-actors grounded in restraint and physical presence.',
      },
      {
        label: 'PRODUCTION DESIGN ALIGNMENT',
        description:
          'Unified material palettes spanning raw plaster, undyed linen, matte charcoal, and custom practical lighting.',
      },
    ],
    previewTag: 'TREATMENT DECK · SCENE 04',
    previewHeadline: 'Visual Monograph & Shotlist Lock',
    previewCode: [
      'SEQ 04 // EXT. COLONNADE — TWILIGHT',
      'LENS   : 40mm Cooke Anamorphic / T2.0',
      'MOVE   : Static lock-off -> micro push 18"',
      'MOOD   : Rain-slicked stone, warm interior pull',
    ],
    stillImage: imgMonsoonNocturne,
    stillAlt: 'Director treatment preview from Nocturne in Monsoon',
  },
  {
    id: 'cinematography',
    index: '02',
    tabTitle: 'CINEMATOGRAPHY & OPTICS',
    heading: 'Optical Craft & Celluloid',
    specs: [
      {
        label: '35MM & 16MM CELLULOID',
        description:
          'Native Kodak Vision3 500T, 250D, and Double-X workflows coordinated directly with Mumbai and London labs.',
      },
      {
        label: 'ANAMORPHIC & VINTAGE GLASS',
        description:
          'Curated lens tests matching Cooke Anamorphic, Panavision Primo, and rehoused vintage primes to each script.',
      },
      {
        label: 'NATURALISTIC LIGHTING PLOTS',
        description:
          'Single-source window shaping, unbleached muslin bounce, and low-contrast practical fixtures for organic depth.',
      },
      {
        label: 'PRECISION EXPOSURE',
        description:
          'Custom on-set show LUTs and incident spot-metering preserving delicate highlight roll-off and shadow grain.',
      },
    ],
    previewTag: 'CAMERA REPORT · ROLL A014',
    previewHeadline: 'Photochemical & Digital Pipeline',
    previewCode: [
      'BODY   : ARRI ALEXA 35 / ARRIFLEX 435',
      'STOCK  : KODAK 5219 500T (+1 PUSH)',
      'FILTER : 1/4 BLACK PRO-MIST · ND 0.6',
      'RATIO  : 2.39:1 SCOPE · 24.000 FPS',
    ],
    stillImage: imgArchiveLight,
    stillAlt: 'Cinema camera and 35mm film reels on warm travertine bench',
  },
  {
    id: 'finishing',
    index: '03',
    tabTitle: 'COLOR & POST-PRODUCTION',
    heading: 'Finishing & Theatrical Delivery',
    specs: [
      {
        label: 'FILM-PRINT COLOR SCIENCE',
        description:
          'Bespoke 2383 photochemical print emulation grading engineered in DaVinci Resolve with subtle optical halation.',
      },
      {
        label: 'EDITORIAL RHYTHM',
        description:
          'Deliberate pacing in offline assembly prioritizing breath, spatial continuity, and tactile sound bridges.',
      },
      {
        label: 'ATMOSPHERIC SOUND DESIGN',
        description:
          'Location field recordings, understated foley, and theatrical 5.1 / Dolby Atmos stems mastered for festival halls.',
      },
      {
        label: 'FESTIVAL & STREAMING MASTERS',
        description:
          'Full 4K DCI-P3 theatrical DCPs, HDR10 streaming deliverables, and archival 35mm film-out print supervision.',
      },
    ],
    previewTag: 'DI COLOR PIPELINE · 4K DCP',
    previewHeadline: 'Print Emulation & Theatrical Mastering',
    previewCode: [
      'SPACE  : ARRI LogC4 -> DaVinci Wide Gamut',
      'PRINT  : Kodak 2383 D60 Warm Stone Split',
      'GRAIN  : 35mm 500T scanned grain overlay (14%)',
      'MASTER : 4K DCI-P3 XYZ 24fps + 5.1 Surround',
    ],
    stillImage: imgGlassHouse,
    stillAlt: 'Warm sunlit plaster interior color grading reference frame',
  },
];

export const MILESTONE_METRICS: MilestoneMetric[] = [
  {
    id: 'views',
    value: '42M+',
    label: 'global screenings & streams',
    detail: 'across MUBI, Criterion Channel, cinema halls, and global fashion campaigns',
    variant: 'wave',
  },
  {
    id: 'laurels',
    value: '19',
    label: 'festival laurels & awards',
    detail: 'including MAMI Mumbai, IFFR Rotterdam, IDFA, and Clermont-Ferrand',
    variant: 'laurel',
  },
  {
    id: 'productions',
    value: '64+',
    label: 'films & campaigns shot',
    detail: 'narrative shorts, feature collaborations, and luxury lookbook films',
    variant: 'aperture',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'kala-quote',
    studio: 'KALA PICTURES',
    quote:
      '“Saachi brings a rare architectural calm to every set. Her command of 35mm light and restraint elevated Nocturne in Monsoon into one of the most memorable visual pieces we have ever produced.”',
    author: 'Vikramaditya Sen',
    role: 'Executive Producer, Kala Pictures',
    initials: 'VS',
    filmRef: 'nocturne-in-monsoon',
    theme: 'light',
  },
  {
    id: 'atelier-quote',
    studio: 'ATELIER VARMA',
    quote:
      '“Few directors understand textile, negative space, and movement simultaneously. Working with Saachi on Thread & Tension gave our collection a permanence that still resonates three seasons later.”',
    author: 'Arundhati Varma',
    role: 'Creative Director, Atelier Varma',
    initials: 'AV',
    filmRef: 'thread-and-tension',
    theme: 'dark',
  },
];

export const FLAGSHIP_CASE_STUDY = {
  eyebrow: 'FEATURED CASE STUDY',
  headline:
    'Nocturne in Monsoon premiered in Official Competition at MAMI & Rotterdam — earning Best Cinematography and 2.4M global MUBI streams.',
  studio: 'MUBI × KALA',
  filmId: 'nocturne-in-monsoon',
};

export const SPEC_VIEWER_TABS: SpecViewerTab[] = [
  {
    id: 'camera-lenses',
    label: 'Camera & Lenses',
    filename: 'camera_package_2026.spec',
    command: 'ARRI ALEXA 35 · ARRIFLEX 435 · ANAMORPHIC',
    lines: [
      'A-CAM       : ARRI ALEXA 35 (4.6K Open Gate, 17 Stops DR)',
      'FILM BODY   : Arriflex 435 Xtreme 35mm (4-Perf Scope)',
      'PRIMES      : Cooke Anamorphic/i SF 32 / 40 / 50 / 75 / 100mm',
      'SPHERICAL   : Panavision Primo Classic Set (T1.9)',
      'DIFFUSION   : Tiffen 1/4 Black Pro-Mist, Schneider Classic Soft',
      'SUPPORT     : OConnor 2575D, Fisher 11 Dolly, Easyrig Vario 5',
    ],
  },
  {
    id: 'film-stock',
    label: '35mm Stock',
    filename: 'kodak_photochemical.spec',
    command: 'KODAK VISION3 · LONDON / MUMBAI LAB PIPELINE',
    lines: [
      'NIGHT EXT   : Kodak Vision3 500T (5219) — Rated EI 800, Push +1',
      'DAY EXT     : Kodak Vision3 250D (5207) — Rated EI 160 (+2/3)',
      'MONOCHROME  : Eastman Double-X 5222 — Silver Gelatin Print Look',
      '16MM CAMPAIGN: Kodak Vision3 7219 500T Super 16 (48fps)',
      'SCANNING    : Scanity HDR 4K Overscan (16-bit DPX Log)',
      'ARCHIVE     : Climate-controlled negative vault + answer print',
    ],
  },
  {
    id: 'lighting-plot',
    label: 'Lighting Plot',
    filename: 'monsoon_scene04.plot',
    command: 'NATURALISTIC SINGLE-SOURCE + PRACTICAL TUNGSTEN',
    lines: [
      'KEY SOURCE  : Existing twilight skylight + 8x8 Unbleached Muslin',
      'INTERIOR    : Practical 2700K dimmed tungsten sconces (35% output)',
      'CONTRAST    : 12x12 Solid black negative fill camera-left (4:1 ratio)',
      'ATMOSPHERE  : Controlled water-based haze + wet-down colonnade',
      'COLOR TEMP  : Camera balanced 4300K for warm interior / cool mist',
      'POWER       : Silent battery-block footprint for zero generator noise',
    ],
  },
  {
    id: 'directors-notes',
    label: "Director's Notes",
    filename: 'visual_manifesto.txt',
    command: 'STILLNESS · OPTICAL SOFTNESS · NEGATIVE SPACE',
    lines: [
      '01. Hold the frame two beats longer than expectation.',
      '02. Let architecture and ambient weather carry dialogue.',
      '03. Shallow depth of field is emotional punctuation, not ornament.',
      '04. Favor tactile surfaces: raw plaster, rain-wet stone, khadi.',
      '05. Every camera move must be earned by an internal shift.',
      '06. Preserve film grain and imperfect natural skin luminance.',
    ],
  },
  {
    id: 'scene-breakdown',
    label: 'Scene Breakdown',
    filename: 'nocturne_sc04_shotlist.csv',
    command: 'SEQ 04 · EXT. CONCRETE COLONNADE · 3 SETUPS',
    lines: [
      'SHOT 04A | WIDE MASTER   | 40mm T2.0 | Static tripod, 54 sec hold',
      'SHOT 04B | MEDIUM PROFILE| 75mm T2.2 | Slow 4ft dolly lateral',
      'SHOT 04C | HANDS / RAIN  | 100mm Macro| Handheld micro-drift, 48fps',
      'AUDIO    | WILD TRACK    | Distant coastal rain + muffled footsteps',
      'DURATION | 01:48 SCREEN TIME · SINGLE CONTINUOUS MOOD ARC',
    ],
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'narrative-direction',
    title: 'Narrative Direction',
    description:
      'From original screenplay development and visual monographs through casting, set choreography, and festival release strategy.',
    deliverable: 'Features · Narrative Shorts · Essays',
    motif: 'orbit',
  },
  {
    id: 'director-of-photography',
    title: 'Director of Photography',
    description:
      'Bespoke 35mm celluloid and large-format digital cinematography built around optical subtlety, architectural framing, and natural light.',
    deliverable: '35mm / 16mm · ARRI Alexa 35 · Anamorphic',
    motif: 'nodes',
  },
  {
    id: 'color-and-finishing',
    title: 'Campaigns & Finishing',
    description:
      'End-to-end creative direction for fashion houses, cultural institutions, and art monographs—supervised through final theatrical grade.',
    deliverable: 'Fashion Films · Monographs · 4K DCP',
    motif: 'wave',
  },
];

export const PRODUCTION_BRIEF_TEMPLATE = [
  'PRODUCTION BRIEF // 2026–2027 SLATE',
  'DIRECTOR / DP : SAACHI SADHWANI',
  'FORMATS       : 35MM · 16MM · ARRI ALEXA 35',
  'REPRESENTATION: MUMBAI · LONDON · WORLDWIDE',
  'INQUIRIES     : studio@saachisadhwani.com',
].join('\n');
