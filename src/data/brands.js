// Brands she has collaborated with, in the order she sent them. One entry per brand; each collaboration is one reel or post.
// A brand with a single collaboration shows a "View on Instagram" button on its card. A brand with several gets its own page
// at /achievements/brands/<slug> automatically (listed in allRoutes and the sitemap), so adding a collaboration here is all it takes.
// `img` is the cover of her own reel or post (cropped so that no child's face shows); without one the card shows a soft art panel.
import domsImg from '../assets/achievements/doms-world-art-day.jpg'
import domsKidzaniaImg from '../assets/achievements/doms-kidzania.jpg'
import heroBooksImg from '../assets/achievements/make-me-hero-books.jpg'
import heroPersonalisedImg from '../assets/achievements/make-me-hero-personalised.jpg'
import kukdukooImg from '../assets/achievements/kukdukoo-fest.jpg'
import marshmallowImg from '../assets/achievements/marshmallow-kids-at-play.jpg'
import godrejImg from '../assets/achievements/godrej-laffaire.jpg'
import troovyImg from '../assets/achievements/troovy-foods.jpg'
import smartokidsImg from '../assets/achievements/smartokids.jpg'
import firstcryImg from '../assets/achievements/firstcry.jpg'
import firstcryMothersDayImg from '../assets/achievements/firstcry-mothers-day.jpg'
import firstcryPineKidsImg from '../assets/achievements/firstcry-pine-kids.jpg'
import firstcrySummerImg from '../assets/achievements/firstcry-summer.jpg'
import firstcryLegoImg from '../assets/achievements/firstcry-lego.jpg'
import skillmaticsImg from '../assets/achievements/skillmatics.jpg'
import tinyTalesImg from '../assets/achievements/tiny-indian-tales.jpg'
import shishyaaImg from '../assets/achievements/shishyaa-waldorf.jpg'
import etrendingImg from '../assets/achievements/etrending-toys.jpg'

const IG = 'https://www.instagram.com/'
const BRAND = 'Brand collaboration'

export const brands = [
  {
    slug: 'doms',
    name: 'DOMS',
    blurb: 'Art and creativity with DOMS, from a World Art Day celebration to a DOMS x KidZania Sunday.',
    collabs: [
      { title: 'World Art Day celebration', kick: 'Invited speaker', d: 'Invited as a speaker for DOMS’ World Art Day celebration, a workshop at their Art Studio.', img: domsImg, alt: 'Chaittali holding a drawing in front of the DOMS board', reel: `${IG}reel/DXJoPvZDIMj/` },
      { title: 'DOMS x KidZania Sunday', kick: 'Posted by DOMS', d: 'A Sunday of colour and creativity at DOMS x KidZania, shared on DOMS’ own page.', img: domsKidzaniaImg, pos: 'center 40%', alt: 'A hand colouring a kite drawing with a DOMS brush pen', reel: `${IG}reel/DTsS-FhjtfI/` },
    ],
  },
  {
    slug: 'make-me-hero-books',
    name: 'Make Me Hero Books',
    blurb: 'Personalised storybooks that make the child the hero of the story, shared in two collaborations.',
    collabs: [
      { title: 'The perfect birthday gift', kick: BRAND, d: 'A birthday gift idea: a personalised storybook that makes the child the hero of 14 professions.', img: heroBooksImg, alt: 'Chaittali holding a Make Me Hero book box', reel: `${IG}reel/De_YzeUzUzy/` },
      { title: 'Personalised storybooks', kick: BRAND, d: 'Why personalised books boost reading skills, confidence and self-esteem in young children.', img: heroPersonalisedImg, alt: 'A boy holding two personalised Make Me Hero books', reel: `${IG}reel/C2rL_mhRaux/` },
    ],
  },
  {
    slug: 'kukdukoo-fest',
    name: 'Kukdukoo Fest',
    collabs: [
      { title: 'A day of play in Mumbai', kick: BRAND, d: 'A day of play, shows, games and superhero moments at Kukdukoo Fest in Mumbai.', img: kukdukooImg, pos: 'center top', alt: 'The Kukdukoo Fest gate with the KK Wagh Cubs sign', reel: `${IG}reel/DeCrcnEzqeG/` },
    ],
  },
  {
    slug: 'marshmallow-kids-at-play',
    name: 'Marshmallow Kids at Play',
    collabs: [
      { title: 'Playdate in Chembur', kick: BRAND, d: 'A playdate at Marshmallow, a new play area in Chembur, with Central Mumbai Divas.', img: marshmallowImg, pos: '38% center', alt: 'The Marshmallow Kids at Play entrance in Chembur', reel: `${IG}reel/C_GHIzXPsm9/` },
    ],
  },
  {
    slug: 'godrej-laffaire',
    name: 'Godrej L’Affaire 2024',
    collabs: [
      { title: 'An evening for creators', kick: 'Event invite', d: 'Invited by Woodpecker Media to an evening of brands and creators in Mumbai.', img: godrejImg, pos: 'center 35%', alt: 'Chaittali at the entrance of Godrej L’Affaire 2024', reel: `${IG}reel/C5Yp3Euxfoe/` },
    ],
  },
  {
    slug: 'troovy-foods',
    name: 'Troovy Foods',
    collabs: [
      { title: 'Tiffin time', kick: BRAND, d: 'A kids’ tiffin made with Troovy’s natural, preservative-free and sugar-free sauces.', img: troovyImg, pos: 'center 30%', alt: 'A kids’ tiffin box with Troovy sauces and snacks', reel: `${IG}reel/DDMPIX3yl5y/` },
    ],
  },
  {
    slug: 'smartokids',
    name: 'Smartokids',
    collabs: [
      { title: 'The activity box', kick: BRAND, d: 'An activity box for mental, emotional and logical growth, as an alternative to screen time.', img: smartokidsImg, pos: 'center 12%', alt: 'The Smartokids 11-in-1 combo pack activity box', reel: `${IG}reel/Ct9GbDDs26a/` },
    ],
  },
  {
    slug: 'firstcry',
    name: 'FirstCry',
    blurb: 'A go-to shop for kids’ toys, clothes and everyday essentials, shared in five collaborations.',
    collabs: [
      { title: 'Balancing tree stacker', kick: BRAND, d: 'A wooden balancing tree stacker that builds creativity, focus and independent play.', img: firstcryImg, alt: 'A colourful wooden balancing tree stacker toy', reel: `${IG}p/Cs3gQyDtgGr/` },
      { title: 'Mother’s Day', kick: BRAND, d: 'A Mother’s Day message on motherhood, shared with FirstCry’s Mother’s Day celebration.', img: firstcryMothersDayImg, alt: 'Chaittali hugging her son on a sandy beach', reel: `${IG}p/C6-puHCxfk1/` },
      { title: 'Pine Kids fashion', kick: BRAND, d: 'Soft, comfortable Pine Kids shirts, T-shirts and footwear from FirstCry’s fashion range.', img: firstcryPineKidsImg, alt: 'Chaittali and her son sitting together on a wooden swing', reel: `${IG}p/C_IVMEMNvIt/` },
      { title: 'Summer holiday shopping', kick: BRAND, d: 'Summer holiday shopping for comfortable kids’ T-shirts from FirstCry’s wide range.', img: firstcrySummerImg, alt: 'A boy in a yellow T-shirt riding a white horse on a beach', reel: `${IG}p/C7Vr_Usx6GU/` },
      { title: 'LEGO Technic', kick: BRAND, d: 'Building blocks that grow focus, fine motor skills and problem solving, from FirstCry.', img: firstcryLegoImg, pos: 'center 25%', alt: 'A LEGO Technic dump truck box held in two hands', reel: `${IG}p/C6xvPO2N-wL/` },
    ],
  },
  {
    slug: 'skillmatics',
    name: 'Skillmatics',
    collabs: [
      { title: 'Peppa Pig game combo', kick: BRAND, d: 'A Peppa Pig game combo that builds alphabet, number and reasoning skills through play.', img: skillmaticsImg, pos: 'center 80%', alt: 'Three Skillmatics Peppa Pig games on a table with balloons behind', reel: `${IG}reel/Cm_ApsjDJ1y/` },
    ],
  },
  {
    slug: 'tiny-indian-tales',
    name: 'Tiny Indian Tales',
    collabs: [
      { title: 'Little Raam and the Moon', kick: BRAND, d: 'A bedtime favourite that sparked a love of reading: the storybook Little Raam and the Moon.', img: tinyTalesImg, alt: 'The cover of the Tiny Indian Tales book Little Raam and the Moon', reel: `${IG}p/C3Pv2AHxNYU/` },
    ],
  },
  {
    slug: 'shishyaa-waldorf-education',
    name: 'Shishyaa Waldorf Education',
    collabs: [
      { title: 'Hasta Rachna Mela', kick: BRAND, d: 'Covered the school’s Hasta Rachna Mela and its Waldorf approach to creative, hands-on learning.', img: shishyaaImg, pos: 'center 55%', alt: 'The colourful Hasta Rachna banner at the school gate', reel: `${IG}reel/C03U0uFNHHA/` },
    ],
  },
  {
    slug: 'etrending-toys',
    name: 'eTrending Toys',
    collabs: [
      { title: 'Christmas at home', kick: BRAND, d: 'A Christmas gift of ornaments and decorations for a winter wonderland at home.', img: etrendingImg, alt: 'Paper Christmas wreath, Santa and star decorations on a wall', reel: `${IG}reel/DEEru-GiD7z/` },
    ],
  },
]

// Brands with more than one collaboration get their own page.
export const brandHasPage = (b) => b.collabs.length > 1
export const brandPath = (b) => `/achievements/brands/${b.slug}`
export const brandPages = brands.filter(brandHasPage)
