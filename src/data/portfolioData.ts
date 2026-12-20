export type DisciplineId =
  | 'art-direction'
  | 'photography'
  | 'graphics-and-layout'
  | 'fashion-design';

export interface DisciplineWork {
  index: string;
  title: string;
  year: string;
  client: string;
  medium: string;
  summary: string;
}

export interface DisciplineSection {
  id: DisciplineId;
  plateNumber: string;
  label: string;
  /** Exact normalized horizontal alignment on the 16:9 hero baseline */
  desktopAlignClass: string;
  plateImage: string;
  plateAlt: string;
  plateCaption: string;
  statement: string;
  works: DisciplineWork[];
}

export const DISCIPLINES: DisciplineSection[] = [
  {
    id: 'art-direction',
    plateNumber: '01',
    label: 'Art Direction',
    desktopAlignClass: 'md:left-[1.8%]',
    plateImage: '/src/assets/images/hero_art_direction_1797006144621.jpg',
    plateAlt:
      'Editorial art direction portrait in draped raw linen and charcoal tailoring against warm pale plaster',
    plateCaption: 'Stillness in Raw Linen',
    statement:
      'Spatial narratives, campaign systems, and tactile print direction grounded in quiet tension and editorial restraint.',
    works: [
      {
        index: '01',
        title: 'Stillness in Raw Linen',
        year: '2026',
        client: 'Atelier Varma',
        medium: 'Campaign & Set Direction',
        summary:
          'Monochrome autumn lookbook built around diffused skylight, unbleached canvas partitions, and hand-set typographic plates.',
      },
      {
        index: '02',
        title: 'Soft Focus Monograph',
        year: '2025',
        client: 'Kala Press',
        medium: 'Exhibition & Print Identity',
        summary:
          'Curatorial direction and optical-blur title sequence for an independent South Asian visual culture annual.',
      },
      {
        index: '03',
        title: 'Objects of Quiet Utility',
        year: '2025',
        client: 'Studio Nori',
        medium: 'Brand World & Casting',
        summary:
          'Art direction for a ceramics and textiles presentation uniting architectural shadow studies with tactile paper ephemera.',
      },
    ],
  },
  {
    id: 'photography',
    plateNumber: '02',
    label: 'Photography',
    desktopAlignClass: 'md:left-[31.2%]',
    plateImage: '/src/assets/images/hero_photography_1797006144012.jpg',
    plateAlt:
      'Fine-art monochrome courtyard photograph with sunlit concrete shadows and a slow-shutter moving figure',
    plateCaption: 'Afterimage Studies I–XII',
    statement:
      'Medium-format portraiture, architectural light studies, and darkroom experiments exploring shallow depth of field.',
    works: [
      {
        index: '01',
        title: 'Afterimage Studies I–XII',
        year: '2026',
        client: 'Personal Archive',
        medium: '120mm Silver Gelatin',
        summary:
          'Slow-shutter movement portraits printed on warm fiber paper, examining gesture as soft optical residue.',
      },
      {
        index: '02',
        title: 'Monsoon Concrete',
        year: '2025',
        client: 'Marg Architectural Review',
        medium: 'Editorial Commission',
        summary:
          'Quiet geometric studies of modernist Mumbai facades photographed during overcast coastal mornings.',
      },
      {
        index: '03',
        title: 'Draped Form',
        year: '2024',
        client: 'Maison Sira',
        medium: 'Lookbook Photography',
        summary:
          'Natural-light studio portraits emphasizing raw selvedge textures, matte charcoal tones, and unretouched skin.',
      },
    ],
  },
  {
    id: 'graphics-and-layout',
    plateNumber: '03',
    label: 'Graphics and Layout',
    desktopAlignClass: 'md:left-[60.6%]',
    plateImage: '/src/assets/images/hero_graphics_layout_1797006144122.jpg',
    plateAlt:
      'Open handmade cotton paper art book with sculptural folded paper sheets on warm travertine stone',
    plateCaption: 'Index of Unseen Margins',
    statement:
      'Swiss-rooted grid architecture, experimental typographic lockups, and tactile publication design.',
    works: [
      {
        index: '01',
        title: 'Index of Unseen Margins',
        year: '2026',
        client: 'Banyan Bookshop',
        medium: '240pp Editorial Monograph',
        summary:
          'Asymmetric typographic system pairing neo-grotesque display cuts with stark typewriter annotations on uncoated stock.',
      },
      {
        index: '02',
        title: 'Tactile Specimen 04',
        year: '2025',
        client: 'Foundry Collective',
        medium: 'Type Specimen & Poster Series',
        summary:
          'Risograph-printed specimen sheets exploring optical distortion, tight leading collisions, and expansive negative space.',
      },
      {
        index: '03',
        title: 'Issue 09: Negative Space',
        year: '2024',
        client: 'Contour Journal',
        medium: 'Magazine Layout System',
        summary:
          'Complete grid redesign prioritizing wide paper margins, hairline indexes, and quiet pacing across essays and photo essays.',
      },
    ],
  },
  {
    id: 'fashion-design',
    plateNumber: '04',
    label: 'Fashion Design',
    desktopAlignClass: 'md:right-[1.9%]',
    plateImage: '/src/assets/images/hero_fashion_design_1797006144913.jpg',
    plateAlt:
      'Sculptural deconstructed charcoal wool crepe coat and draped undyed khadi silk silhouette',
    plateCaption: 'Collection 03 — Unfinished Edge',
    statement:
      'Sculptural tailoring, hand-loomed khadi and raw silk silhouettes, and textile research rooted in restraint.',
    works: [
      {
        index: '01',
        title: 'Collection 03 — Unfinished Edge',
        year: '2026',
        client: 'Independent Capsule',
        medium: '14-Look Womenswear Capsule',
        summary:
          'Deconstructed coats and bias-cut trousers crafted from undyed kala cotton, charcoal wool crepe, and raw silk organza.',
      },
      {
        index: '02',
        title: 'Fold & Tension',
        year: '2025',
        client: 'Textile Biennale Showcase',
        medium: 'Experimental Garment Study',
        summary:
          'Zero-waste pattern engineering translating paper origami seams into fluid monochrome outerwear.',
      },
      {
        index: '03',
        title: 'Archive Uniforms',
        year: '2024',
        client: 'Gallery 08',
        medium: 'Bespoke Uniforms',
        summary:
          'Minimalist stone-dyed workwear coats designed for gallery archivists and printmakers.',
      },
    ],
  },
];

export const ARTIST_PROFILE = {
  name: 'SAACHI SADHWANI',
  role: 'Multidisciplinary Designer & Art Director',
  location: 'Mumbai / London',
  bio: 'Working across art direction, photography, editorial layout, and fashion design, Saachi Sadhwani builds tactile visual worlds defined by stark negative space, optical subtlety, and quiet permanence.',
  email: 'studio@saachisadhwani.com',
  instagram: '@saachisadhwani',
  availability: 'Selected commissions & collaborations for 2026–2027',
};
