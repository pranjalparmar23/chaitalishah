// Cover photos for the blog cards and reading pages. Photos by other people come from Unsplash (free to use under the
// Unsplash License, no attribution required; credited here anyway). The IIDE feature uses a photo of Chaittali already on the site.
import brainHalves from '../assets/blog/right-brain-paint.jpg'
import iide from '../assets/blog/humans-of-iide.jpg'
import rainbow from '../assets/blog/toddler-rainbow.jpg'
import microphone from '../assets/blog/public-speaking-microphone.jpg'
import sunrise from '../assets/blog/new-year-sunrise.jpg'

export const blogCovers = {
  'why-is-right-brain-education-important': {
    src: brainHalves,
    fit: 'contain', // show the whole picture (heart and music notes included) on any card shape
    alt: 'A brain seen from above: the left half filled with maths, numbers and formulas, the right half bursting with colourful paint, a red heart and music notes',
    credit: ['Tumisu', 'https://pixabay.com/illustrations/brain-left-logic-language-science-5662029/', 'on Pixabay', 'Illustration by '],
  },
  'humans-of-iide-chaitali-shah': {
    src: iide,
    alt: 'Chaittali Shah in a green top, from the Humans of IIDE post',
    tagTop: true, // the tag sits top right so it does not cover her name on the photo
    credit: ['Photo: IIDE (@iideonline)', 'https://www.instagram.com/p/Cj72DovyPWv/', 'on Instagram'],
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
