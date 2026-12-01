// ============================================================================
//  WRITING — one piece per format. Each is a notebook "leaf": a tag, a title,
//  a one-line logline, a genre/audience line, and a doodle (drawn on scroll).
//  The logline opens to the full synopsis in the click-through overlay.
//  sketch: any name from the Sketch component's library
//          (e.g. clapper, spotlight, tv, book — or send your own line art).
// ============================================================================
export type Piece = {
  tag: string;
  title: string;
  logline: string;      // shown on the leaf; opens to the synopsis
  audience: string;     // one line: genre + who it's for (e.g. "Comedy for adults")
  synopsis: string;     // longer — shown in the click-through overlay; wrap titles in *asterisks* to italicize
  sketch: string;
};

export const pieces: Piece[] = [
  {
    tag: 'Feature Film',
    title: 'Goldfish',
    logline:
      "In the wake of her father's early death, a young girl takes her goldfish where her father always promised to take her, The Grand Canyon, despite the pursuit of her tormented uncle and high-strung mother.",
    audience: 'Magical realism for adults',
    synopsis:
      "Prescott, Arizona, 2008. Eight-year-old India's father has just died, and the whole family has crammed into her mother's house to pick at each other over dinner. Her mother, Luciana, can't brush her teeth anymore because she and Tulio always did it together, so she chews gum. India's uncle Marcello, an Iraq veteran who bolted before giving the eulogy, hides in a hammock out back. Nobody is okay.\n\nIndia's closest confidant is her pet goldfish, who, from her perspective, looks like a man with the glass fishbowl on his head, and who is tired of his place on her windowsill. India's dad had promised to take her to the Grand Canyon once he got better, but he never did, and Luciana has other problems. So India decides her goldfish deserves to see something wonderful. She sneaks out with the bowl in her lap and catches a tour bus, and the farther she gets from home, the more the trip takes on the color of her imagination: magic jelly beans, a candy man, and a boy named Rocket who is almost certainly lying about his name. But she ends up alone in a ghost town, where run-ins with locals threaten her journey to the canyon.\n\nLuciana chases her with a hopelessly green police temp. Marcello, armed and haunted by his brother-in-law's death, gets to India first. She sees his gun and runs. A helicopter, a loose rock, and his internal war collide, and the two of them go over the rim.\n\nIndia lives. Marcello loses a leg, and nearly his life. Luciana has to decide how much of her brother she can afford to keep close.\n\n*Goldfish* is a family dramedy for the audience of *Little Miss Sunshine* and *The Florida Project*: adults who like their grief funny and seen through a kid's eyes.",
    sketch: 'goldfish',
  },
  {
    tag: 'Animated Pilot',
    title: 'Riftgard',
    logline:
      "A restless young goddess accidentally tears open the door between the gods' world and the mortal one, and now she has to sneak down to earth and wrangle a menagerie of runaway myths back home before anyone finds out.",
    audience: 'Animated fantasy-adventure for kids 7+ (TV-Y7-FV)',
    synopsis:
      "Princess Erika of Asgard has a real gift for trouble, happiest when she's smuggling a magical cow into the royal library. Her brother Jorunn is the responsible one, the future king everyone watches, which leaves Erika free to make all the mischief she likes. Then one kind impulse backfires. Slipping into the stables to send a captured mortal boy home, she cracks open a portal to the human world, and a whole menagerie of myths stampedes through after him. Suddenly the beasts of legend are loose on earth, it's her fault, and nobody will take her seriously enough to help. So she steps through the rift to fix it herself.\n\n*Riftgard* is an animated fantasy-adventure about a girl caught between two worlds and the mortals who just might become her truest friends.",
    sketch: 'dragon',
  },
];
