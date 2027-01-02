// One real photo for each of the 7 Pillars, in the same order as site.pillars.
// All are free-licence Unsplash photos (https://unsplash.com/license). They show hands,
// backs and activities rather than recognisable children's faces. Photographers are
// credited in src/assets/pillars/CREDITS.md (Unsplash does not require a visible credit).
import sensory from '../assets/pillars/sensory.jpg'
import memory from '../assets/pillars/memory.jpg'
import language from '../assets/pillars/language.jpg'
import movement from '../assets/pillars/movement.jpg'
import feelings from '../assets/pillars/feelings.jpg'
import creative from '../assets/pillars/creative.jpg'
import math from '../assets/pillars/math.jpg'

export const pillarPhotos = [
  { src: sensory, pos: '50% 35%', alt: 'A hand dropping colourful water beads into a bowl', by: 'Mieke Campbell', url: 'https://unsplash.com/photos/person-holding-pink-yellow-and-silver-beads-eM8T8t05EhY' },
  { src: memory, pos: '50% 50%', alt: 'Two pairs of children’s hands fitting together a colourful puzzle on a wooden table', by: 'Compagnons', url: 'https://unsplash.com/photos/child-playing-with-puzzle-game-0W44oVOUf4g' },
  { src: language, pos: '50% 35%', alt: 'A child in a rust-coloured jumper turning the pages of a picture book', by: 'Sven Brandsma', url: 'https://unsplash.com/photos/toddler-holding-storybook-Nqv93VRcH18' },
  { src: movement, pos: '50% 38%', alt: 'A child jumping with arms wide against a sunset sky, shown as a silhouette', by: 'insung yoon', url: 'https://unsplash.com/photos/child-jumping-on-beach-at-sunset-t05snz4WaEw' },
  { src: feelings, pos: '62% 50%', alt: 'A grown-up holding a little girl’s hand beside a lake', by: 'Sandra Seitamaa', url: 'https://unsplash.com/photos/girl-in-pink-jacket-holding-her-hair-FWfTtCvgm_8' },
  { src: creative, pos: '50% 30%', alt: 'A child’s hand painting with a brush over a palette of bright paints', by: 'Emanuel Haas', url: 'https://unsplash.com/photos/a-person-holding-a-paintbrush-and-painting-on-a-piece-of-art-ea_5uIeaQOU' },
  { src: math, pos: '45% 50%', alt: 'A wooden abacus with rows of colourful beads', by: 'Kati Hoehl', url: 'https://unsplash.com/photos/a-wooden-abacusk-sitting-on-top-of-a-table-next-to-a-plant-i3rBo3b9QbA' },
]
