// ============================================================================
//  COSTUME CONTENT — projects shown as "oak tags" on a rail. Clicking a tag
//  opens an in-page plate overlay (✕ to close) with each piece's imagery + note.
//
//  Each Project = one production (or paper project). Each Piece is a costume
//  "look" with whatever images exist:
//     name?      short heading over the plate (character / look name)
//     final?     finished costume photo  (omit for paper / unrealized projects)
//     closeups?  detail shots of the final
//     bts?       behind-the-scenes photos
//     photos?    extra finished photos beside the final
//     rendering? the design illustration
//     renderings? extra renderings shown in the same plate
//     technicals? design / technical sheets
//     progress?  in-progress / construction photos
//     swatches?  fabric swatches
//     caption?   the written note that travels with the piece (preview → full)
//
//  kind: 'realized' = has production photos; 'paper' = design-only (renderings).
// ============================================================================

export type Piece = {
  name?: string;           // short heading over the plate (character / look name)
  caption?: string;
  final?: string;
  finalLabel?: string;     // overrides the 'Final' stamp on the main image (e.g. 'Close Up')
  rendering?: string;
  renderings?: string[];   // extra renderings shown in the same plate
  technicals?: string[];   // design/technical sheets that pair with the final
  progress?: string[];
  swatches?: string[];
  photos?: string[];       // extra finished photos (shown beside the final)
  closeups?: string[];     // detail / close-up shots of the final
  bts?: string[];          // behind-the-scenes photos (labelled "Behind the Scenes")
};

export type Project = {
  id: string;
  show: string;        // production name (handwritten on the tag)
  company: string;     // producing company
  director: string;
  role: string;        // your role / credit
  year: string;
  kind: 'realized' | 'paper';
  blurb?: string;
  videos?: { id: string; label: string }[];  // YouTube clips → thumbnail chips that play in the panel
  coverPos?: string;    // object-position for the rack card thumbnail (preview crop only)
  coverImage?: string;  // dedicated rack thumbnail image (overrides the derived cover)
  pieces: Piece[];
};

// image path helper — files live in /public/costume/<id>/<file>.jpg
const im = (id: string, file: string) => `/costume/${id}/${file}.jpg`;

export const projects: Project[] = [
  // ---- Knights of the Old Republic — Studio 70 (realized) ------------------
  {
    id: 'kotor',
    show: 'Knights of the Old Republic', company: 'Studio 70', director: 'Austin Parenti', role: 'Costume Director', year: '2025–Present', kind: 'realized',
    blurb: 'Knights of the Old Republic is a fan-made feature film trilogy.',
    videos: [{ id: 'b_h2gfT5H4Q', label: 'Teaser Trailer' }],
    pieces: [
      // two Tusken Raider photos: wide full-body main + "Close Up" thumbnail
      { caption: 'Boots and accessories designed and crafted by Kaylee Renaud.',
        final: im('kotor', 'look-2'), closeups: [im('kotor', 'cover')] },
      // The Engineer: lightsaber-standing final + its technical drawing
      { final: im('kotor', 'look-1'), technicals: [im('kotor', 'look-3')] },
      // Eli: bug-helmet final + its technical drawing
      { caption: 'Designed by Kaylee Renaud. Silicon pieces crafted by Walter Welsh.',
        final: im('kotor', 'look-7'), technicals: [im('kotor', 'look-4')] },
      // Lena: final costume photo (large) + its technical drawing beside it
      { caption: 'Designed by Kaylee Renaud, crafted by Marie Cosplay Shop.',
        final: im('kotor', 'lena-final'), technicals: [im('kotor', 'look-6')] },
      // Sith Troopers: wide group shot + close-up of the EVA foam armor
      { caption: 'Sith Troopers, with armor made from EVA foam. Crafted in collaboration with Ziyan Zheng and Andreas Cosco.',
        final: im('kotor', 'sith-troopers'), closeups: [im('kotor', 'sith-trooper-close')] },
    ],
  },

  // ---- Eurydice — NYU Tisch ETW (realized) ---------------------------------
  //  close-ups paired with their renderings; group shots stand alone
  {
    id: 'eurydice',
    show: 'Eurydice', company: 'NYU Tisch ETW', director: 'Elia Monte-Brown', role: 'Costume Designer', year: 'Fall 2026', kind: 'realized',
    blurb: 'Thank you to our Associate Z Wechsler and our Assistant Ollie Reece!',
    coverImage: im('eurydice', 'underworld-group'),   // Kaylee's pick for the card
    coverPos: '50% center',
    pieces: [
      { name: 'Eurydice — Paz Spannus · Orpheus — Elliot Ingram', final: im('eurydice', 'beach'), rendering: im('eurydice', 'r-eurydice-beach'), renderings: [im('eurydice', 'r-orpheus-beach')] },
      { name: 'Eurydice — Paz Spannus · Interesting Man — Nicky Little', final: im('eurydice', 'wedding'),
        rendering: im('eurydice', 'r-eurydice-wedding'), renderings: [im('eurydice', 'r-interesting-man')] },
      { name: 'Interesting Man — Nicky Little · Eurydice — Paz Spannus', final: im('eurydice', 'interesting-man'), finalLabel: 'Close Up' },
      { name: 'Orpheus — Elliot Ingram', final: im('eurydice', 'orpheus-suit'), rendering: im('eurydice', 'r-orpheus-suit') },
      { name: 'Father — Montana Jones', final: im('eurydice', 'father'), rendering: im('eurydice', 'r-father') },
      { name: 'Eurydice — Paz Spannus', final: im('eurydice', 'eurydice-umbrella'), rendering: im('eurydice', 'r-eurydice-underworld') },
      { name: 'Little Stone — Maddy Kelly · Big Stone — Jasper Moore · Loud Stone — Kaya Bayley-Hay · Little Stone — Jo Allen', final: im('eurydice', 'stones') },
      { name: 'Little Stone — Jo Allen', final: im('eurydice', 'little-stone-1'), rendering: im('eurydice', 'r-little-stone-1') },
      { name: 'Little Stone — Maddy Kelly', final: im('eurydice', 'little-stone-2'), rendering: im('eurydice', 'r-little-stone-2') },
      { name: 'Big Stone — Jasper Moore', final: im('eurydice', 'big-stone'), rendering: im('eurydice', 'r-big-stone') },
      { name: 'Loud Stone — Kaya Bayley-Hay', final: im('eurydice', 'loud-stone'), rendering: im('eurydice', 'r-loud-stone') },
      { name: 'Little Stone — Maddy Kelly · Big Stone — Jasper Moore · Little Stone — Jo Allen · Loud Stone — Kaya Bayley-Hay', final: im('eurydice', 'stones-2') },
      { name: 'Little Stone — Jo Allen · Big Stone — Jasper Moore · Loud Stone — Kaya Bayley-Hay · Little Stone — Maddy Kelly · Father — Montana Jones · Eurydice — Paz Spannus', final: im('eurydice', 'underworld-group') },
      { name: 'Orpheus — Elliot Ingram', final: im('eurydice', 'orpheus-raincoat'), rendering: im('eurydice', 'r-orpheus-raincoat') },
      { name: 'Child — Elliott Moxcey', final: im('eurydice', 'child'), rendering: im('eurydice', 'r-child') },
      { final: im('eurydice', 'lord-group') },
      { name: 'Orpheus — Elliot Ingram · Eurydice — Paz Spannus', final: im('eurydice', 'orpheus-rain') },
    ],
  },

  // ---- Sunday in the Park with George — Tisch New Theater (realized) -------
  {
    id: 'sunday-in-the-park',
    show: 'Sunday in the Park with George', company: 'Tisch New Theater', director: 'Clark Worden', role: 'Costume Consultant', year: 'Dec. 2026', kind: 'realized',
    blurb: "Performed at Atlantic Theater Company's Linda Gross Theater.",
    coverPos: '45% center',   // keep him centered in the card crop
    pieces: [
      // grouped into plates (big photo + thumbnails) so the panel stays compact
      { final: im('sunday-in-the-park', 'look-4'),               // card cover (Kaylee's pick)
        photos: [im('sunday-in-the-park', 'dot-parasol'), im('sunday-in-the-park', 'look-5')] },
      { final: im('sunday-in-the-park', 'ruffle-collar'),
        photos: [im('sunday-in-the-park', 'look-1'), im('sunday-in-the-park', 'pair')] },
      { final: im('sunday-in-the-park', 'ladies'),
        photos: [im('sunday-in-the-park', 'gentlemen'), im('sunday-in-the-park', 'look-6')] },
      { final: im('sunday-in-the-park', 'look-2'),
        photos: [im('sunday-in-the-park', 'ensemble-parasol'), im('sunday-in-the-park', 'look-3')] },
    ],
  },

  // ---- Be All End All — Playwrights Horizons (realized) -------------------
  {
    id: 'be-all-end-all',
    show: 'Be All End All', company: 'Playwrights Horizons', director: 'Delia Dumont', role: 'Costume Designer', year: 'Nov. 2026', kind: 'realized',
    blurb: 'Written by Jenn Martin.',
    coverImage: im('be-all-end-all', 'look-2'),   // the mime shot (Kaylee's pick)
    coverPos: '46% center',
    pieces: [
      { final: im('be-all-end-all', 'look-1') },
      { final: im('be-all-end-all', 'look-2') },
      { final: im('be-all-end-all', 'look-3') },
      { final: im('be-all-end-all', 'look-4') },
      { final: im('be-all-end-all', 'look-5') },
    ],
  },

  // ---- The Melody Goes — short film, dir. Claire Zhang (realized) ---------
  {
    id: 'melody-goes',
    show: 'The Melody Goes', company: '', director: 'Claire Zhang', role: 'Costume Designer', year: 'Oct. 2026', kind: 'realized',
    blurb: 'In a dystopian world where cellos are banned, a woman hides her instrument while soldiers raid her home.',
    pieces: [
      { rendering: im('melody-goes', 'rendering') },            // the costume rendering leads the plates
      { final: im('melody-goes', 'look-1') },                   // first production still → card cover
      { final: im('melody-goes', 'look-2') },
      { final: im('melody-goes', 'look-3') },
      { bts: [im('melody-goes', 'bts')] },                      // behind-the-scenes, last
    ],
  },

  // ---- As You Like It — NYU Classical Studio (realized) --------------------
  {
    id: 'as-you-like-it',
    show: 'As You Like It', company: 'NYU Classical Studio', director: 'Daniel Spector', role: 'Associate Designer', year: '2026', kind: 'realized',
    blurb: 'As You Like It was performed in the round by fourteen players, who took on different roles each night.',
    pieces: [
      { final: im('as-you-like-it', 'cover') },                 // *_COVER → card cover
      { final: im('as-you-like-it', 'look-1') },
      { final: im('as-you-like-it', 'look-2') },
      { final: im('as-you-like-it', 'look-3') },
      { final: im('as-you-like-it', 'look-4') },
      { final: im('as-you-like-it', 'look-5') },
      { final: im('as-you-like-it', 'look-6') },
      { final: im('as-you-like-it', 'look-7') },
    ],
  },

  // ---- Peter and the Starcatcher — paper (renderings) ----------------------
  {
    id: 'peter-starcatcher',
    show: 'Peter and the Starcatcher', company: 'Costume Design III', director: '', role: 'Costume Designer', year: '2025', kind: 'paper',
    blurb: "A final project for Costume Design III, under the instruction of Orla Long. I've been in love with the play Peter and the Starcatcher by Rick Elice for years now, and this was my chance to bring it to life on paper!",
    pieces: [
      { rendering: im('peter-starcatcher', 'teacher') },   // *_COVER → card cover
      { rendering: im('peter-starcatcher', 'peter-act1') },
      { rendering: im('peter-starcatcher', 'peter-act2') },
      { caption: 'Designed by Kaylee Renaud. Crafted by Michelle Roy.',
        rendering: im('peter-starcatcher', 'mermaid-molly-rendering'),
        technicals: [im('peter-starcatcher', 'mermaid-molly-technicals')],
        progress: [im('peter-starcatcher', 'mermaid-molly-build')] },
      { rendering: im('peter-starcatcher', 'molly-nightgown') },
      { rendering: im('peter-starcatcher', 'black-stache') },
      { rendering: im('peter-starcatcher', 'alf') },
      { rendering: im('peter-starcatcher', 'grempkin') },
      { rendering: im('peter-starcatcher', 'fighting-prawn') },
    ],
  },

  // ---- Billiards — NYU Intermediate Narrative (realized) -------------------
  {
    id: 'billiards',
    show: 'Billiards', company: 'NYU Intermediate Narrative', director: 'Josh Li', role: 'Designer & Wardrobe', year: '2026', kind: 'realized',
    blurb: 'A recent graduate reconnects with his father, who has recently come to the U.S. from China, over a game of pool.',
    pieces: [
      { final: im('billiards', 'look-1') },                     // no COVER file → first look
      { final: im('billiards', 'look-2') },
      { final: im('billiards', 'look-3') },
      { final: im('billiards', 'look-4') },
    ],
  },

  // ---- Weightless — NYU Intermediate Narrative (realized) ------------------
  {
    id: 'weightless',
    show: 'Weightless', company: 'NYU Intermediate Narrative', director: 'Kevin Sherman', role: 'Costume Designer', year: '2026', kind: 'realized',
    blurb: 'Weightless takes place in the mind of a boy the moments after his passing, as he watches his parents respond to his death.',
    pieces: [
      { final: im('weightless', 'look-1') },                    // now first + card cover
      { final: im('weightless', 'cover') },
      { final: im('weightless', 'look-2') },
      { final: im('weightless', 'look-3') },
    ],
  },

  // ---- Like Mother — NYU Sight & Sound (realized) --------------------------
  {
    id: 'like-mother',
    show: 'Like Mother', company: 'NYU Sight & Sound: Filmmaking', director: 'Ziyan Zheng', role: 'Costume Designer', year: '2024', kind: 'realized',
    blurb: 'A collaborative narrative dance piece featuring Daijia Monae and Tianna Trenae from The Ailey School.',
    coverImage: im('like-mother', 'cover-card'),   // dedicated crop framing the two dancers
    pieces: [
      { final: im('like-mother', 'look-3') },                   // cover (Kaylee's pick)
      { final: im('like-mother', 'look-1') },
      { final: im('like-mother', 'look-2') },
    ],
  },

  // ---- Renderings — paper (illustration) -----------------------------------
  {
    id: 'rendering-study',
    show: 'Renderings', company: 'Independent', director: '', role: 'Illustrator / Designer', year: '', kind: 'paper',
    pieces: [
      { rendering: im('rendering-study', 'queen-elizabeth') },
      // Cirkus Kouzel — three renderings on one plate
      { rendering: im('rendering-study', 'cirkus-clown'),
        renderings: [im('rendering-study', 'cirkus-ringmaster'), im('rendering-study', 'cirkus-balancing-act')] },
      { rendering: im('rendering-study', 'matching-set-sketch'),
        technicals: [im('rendering-study', 'matching-set-technical')] },
      { rendering: im('rendering-study', 'temasek-kit') },
      { rendering: im('rendering-study', 'temasek-frenchie') },
    ],
  },
];

// the trailing tags — upcoming productions (each a "coming soon" teaser)
export const upcomingList: { id: string; show: string; company?: string; director?: string; role?: string; date?: string; note?: string; blurb?: string }[] = [
  {
    id: 'vp-scifi',
    show: 'Untitled Sci-Fi Project',
    company: 'NYU Virtual Production',
    blurb: 'A sci-fi collaboration with the NYU Virtual Production studio. Details not yet released.',
  },
];
// kept for anything still importing the single teaser
export const upcoming = upcomingList[0];
