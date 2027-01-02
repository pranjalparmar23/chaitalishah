// Cover photos for the blog cards and reading pages. Photos by other people come from Unsplash (free to use under the
// Unsplash License, no attribution required; credited here anyway). The IIDE feature uses a photo of Chaittali already on the site.
import watercolor from '../assets/blog/right-brain-watercolor.jpg'
import rainbow from '../assets/blog/toddler-rainbow.jpg'
import microphone from '../assets/blog/public-speaking-microphone.jpg'
import sunrise from '../assets/blog/new-year-sunrise.jpg'
import portrait from '../assets/portrait-about.jpg'

export const blogCovers = {
  'why-is-right-brain-education-important': {
    src: watercolor,
    alt: 'A hand mixing green watercolour paint on a colourful palette',
    credit: ['Fallon Michael', 'https://unsplash.com/photos/paint-palette-1yZI30karxI'],
  },
  'humans-of-iide-chaitali-shah': {
    src: portrait,
    alt: 'Chaittali Shah smiling, with her arms folded',
    pos: 'center 22%',
  },
  'activities-for-toddlers-concentration-and-patience': {
    src: rainbow,
    alt: 'A wooden rainbow stacking toy in pastel colours',
    credit: ['Max Di Capua', 'https://unsplash.com/photos/rainbow-clay-toy-7pmdVjyv2ac'],
  },
  'be-a-confident-public-speaker': {
    src: microphone,
    alt: 'A microphone on a stand, lit by stage lights',
    credit: ['Matthew Jungling', 'https://unsplash.com/photos/black-and-silver-microphone-on-stand-l3abtqeY38E'],
  },
  'new-year-new-beginnings': {
    src: sunrise,
    alt: 'Green grass glowing in warm morning sunlight',
    credit: ['Sara Kurfeß', 'https://unsplash.com/photos/sun-rays-on-green-grass-field-ltE8bDLjX9E'],
  },
}
