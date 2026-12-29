// The Series page and the video detail pages are built from this file.
// Summaries, descriptions and takeaways restate what each Instagram video's own caption says.
import { brainSeries, zeroNineSeries } from './content.js'

const brainDetails = {
  1: {
    tags: ['Right brain', 'Left brain', 'Whole-brain'],
    summary: 'What happens when a child’s logical left brain and creative right brain work together.',
    about: [
      'Chaittali opens the series with one idea: when you balance the left brain (logic and analysis) with the right brain (creativity and intuition), you unlock a whole new level of cognitive abilities.',
      'She calls it a superpower for your child’s potential and walks through what integrating both sides can bring.',
    ],
    pointsTitle: 'Benefits of using both sides of the brain',
    points: [
      'Enhanced creativity and problem-solving skills',
      'Improved memory and concentration',
      'Boosted self-awareness and emotional intelligence',
      'Increased innovation and productivity',
    ],
  },
  2: {
    tags: ['Right brain education', 'Neurons', 'Early years'],
    summary: 'Why the early years matter: babies arrive with over 100 billion neurons.',
    about: [
      'Babies are born with an incredible capacity for learning and growth, with over 100 billion neurons.',
      'Chaittali explains that by age 3, up to 90% of these neurons can be lost if they are not stimulated. That is where Right Brain Education comes in: a nurturing environment that stimulates creativity, imagination and critical thinking helps children reach their full potential.',
      'The video ends with a question for parents: do you believe right brain education can help unlock your child’s hidden potential?',
    ],
    pointsTitle: 'Key ideas',
    points: [
      'Babies are born with over 100 billion neurons.',
      'Chaittali says up to 90% can be lost by age 3 if they are not stimulated.',
      'Creativity, imagination and critical thinking activities help children grow.',
    ],
  },
  3: {
    tags: ['Movement', 'Physical activity', 'Focus'],
    summary: 'How regular physical activity boosts memory, focus and thinking skills.',
    about: [
      'Physical activity is essential for brain development. Chaittali explains that regular exercise boosts cognitive skills, memory and focus, helps children do better in learning, builds self-confidence and self-esteem, and develops social skills and teamwork.',
      'She then suggests simple ways to keep little ones active every day.',
    ],
    pointsTitle: 'Ways to keep children active',
    points: ['Sports and games', 'Dance and movement classes', 'Outdoor play and exploration', 'Yoga and mindfulness practices'],
  },
  4: {
    tags: ['Talking to baby', 'Language', 'Bonding'],
    summary: 'Why talking to your baby is one of the most powerful ways to build their brain.',
    about: [
      'Your voice, your words and your interactions with your little one lay the foundation for their thinking, social and emotional growth.',
      'Chaittali lists the benefits of talking to your baby: it boosts brain development, enhances language skills and vocabulary, prepares them for reading and learning, strengthens your bond, and encourages social skills.',
    ],
    pointsTitle: 'Tips to make conversation a priority',
    points: [
      'Talk to your baby throughout the day',
      'Describe what you are doing and seeing',
      'Read books and sing songs together',
      'Respond to your baby’s coos and babbles',
      'Engage in face-to-face interaction',
    ],
  },
  5: {
    tags: ['Brain Gym', 'Fine motor skills', 'Focus'],
    summary: 'Five fun, quick Brain Gym exercises to try with your child.',
    about: [
      'Brain Gym activities improve focus, concentration and cognitive skills, enhance hand-eye coordination and fine motor skills, boost memory, attention and processing speed, and build self-confidence and emotional well-being.',
      'In this video Chaittali shows five simple exercises you can do together at home.',
    ],
    pointsTitle: 'The 5 exercises',
    points: [
      'Crumbling paper: fine motor skills and hand-eye coordination',
      'Squishing a soft ball: hand strength, and helps regulate emotions',
      'Movement memory tic tac toe: memory, attention and thinking',
      'Victory fingers: hand-eye coordination, focus and confidence',
      'Join all fingers and roll one by one: fine motor skills',
    ],
  },
  6: {
    tags: ['Music', 'Concentration', 'Learning'],
    summary: 'The right kind of music can support focus, calm and learning.',
    about: [
      'Some tunes help you focus while others help you relax, because music has a direct impact on the brain. Chaittali explains that for children the right kind of music can be a game-changer.',
      'Music is not just entertainment: she calls it brain food.',
    ],
    pointsTitle: 'What she suggests',
    points: [
      'Baroque music from Mozart, Bach and Vivaldi can enhance concentration and problem-solving',
      'Soft nature sounds make learning feel relaxing and natural',
      'High-frequency sounds, like Solfeggio frequencies, can boost creativity and emotional connection',
      'Learning an instrument strengthens motor skills and brain power',
    ],
  },
  7: {
    tags: ['Sensory play', 'Messy play', 'Memory'],
    summary: 'Why the messier children play, the more they learn.',
    about: [
      'Sensory stimulation is very important for brain development. When children squish, splash and explore, they are building important brain connections.',
      'Touching different textures, experimenting with colours and listening to new sounds strengthen memory, problem-solving skills and emotional regulation.',
    ],
    pointsTitle: 'What to remember',
    points: [
      'Let them dig into sand, water or paint',
      'It might look chaotic, but it is one of the best ways to learn',
      'Textures, colours and sounds all build brain connections',
    ],
  },
  8: {
    tags: ['Brain activities', 'Storytelling', 'Mindfulness'],
    summary: 'Three simple but powerful ways to improve your child’s brain development.',
    about: [
      'In under a minute Chaittali shares three simple activities that can have a big impact when you try them with your child.',
    ],
    pointsTitle: 'The 3 ways',
    points: [
      'Play challenging games: puzzles, riddles, art, or doing usual things differently, like holding a brush with the other hand',
      'Encourage your child to narrate their day, a book they read or something they imagined, to build storytelling and expressing thoughts in speech',
      'Mindfulness and meditation: nature walks, sensory bins, fun breathing exercises, calming music, yoga and exercise, which can improve emotional intelligence',
    ],
  },
}

const zeroNineDetails = {
  1: {
    tags: ['0-3 months', 'First 1000 days', 'Brain development'],
    summary: 'Your baby’s first 1000 days are a window of opportunity for brain development, growth and future success.',
    about: [
      'From pregnancy to age 2, your baby’s first 1000 days are crucial for their brain development, growth and future success.',
      'During this time their brain is wired, and the foundation for learning, behaviour and health is built.',
    ],
    pointsTitle: 'Nourish your baby’s potential with',
    points: ['Love and affection', 'Proper nutrition', 'Stimulating play and interaction', 'Positive environments'],
  },
  2: {
    tags: ['0-3 months', 'Skin-to-skin', 'Bonding'],
    summary: 'Skin-to-skin contact with your newborn can work wonders for both of you.',
    about: ['Chaittali explains how skin-to-skin contact with your newborn helps, and encourages you to get cozy with your little one.'],
    pointsTitle: 'Skin-to-skin helps to',
    points: [
      'Regulate baby’s heartbeat and breathing',
      'Boost baby’s immune system',
      'Promote bonding and attachment',
      'Reduce stress and anxiety',
      'Support brain development',
    ],
  },
  3: {
    tags: ['0-3 months', 'Newborn sounds', 'Lullabies'],
    summary: 'Three special sounds that bring peace, comfort and joy to your newborn.',
    about: ['Your newborn loves these 3 special sounds. Chaittali also invites parents to share their favourite lullabies or mom moments.'],
    pointsTitle: 'The 3 sounds',
    points: ['Your heartbeat: familiar and comforting', 'Lullabies: calming and soothing', 'Mom’s voice: the most loved and recognizable'],
  },
  4: {
    tags: ['0-3 months', 'Calm environment', 'Routine'],
    summary: 'A calm, peaceful space can boost your baby’s brain development.',
    about: [
      'A calm environment supports healthy neural connections and cognitive growth. Chaittali suggests creating a happy and peaceful space for your little one to thrive.',
      'Loud environments can overload a baby’s sensitive brain, so a serene atmosphere is the better choice.',
    ],
    pointsTitle: 'How to create a peaceful space',
    points: ['Soft pastel colours', 'Soothing music or white noise', 'A consistent routine', 'Avoid loud environments'],
  },
  5: {
    tags: ['0-3 months', 'Visual stimulation', 'High contrast'],
    summary: 'High-contrast colours can stimulate your newborn’s vision and brain development.',
    about: ['Brainpower can start from day 1. For 0-3 months, Chaittali shares visual stimulation activities to engage your little one’s senses.'],
    pointsTitle: 'Visual stimulation activities',
    points: ['Black and white patterns', 'High-contrast colors', 'Simple shapes and faces'],
  },
  6: {
    tags: ['0-3 months', 'Tummy time', 'Brain wiring'],
    summary: 'Tummy time is crucial for your baby’s brain development, not just their muscles.',
    about: ['Tummy time is not only about strengthening neck and back muscles. Chaittali explains what else it helps your baby develop.'],
    pointsTitle: 'Tummy time helps develop',
    points: ['Balance and coordination', 'Early reading skills', 'Brain wiring and neural connections'],
  },
  7: {
    tags: ['0-3 months', 'Eye gazing', 'Social skills'],
    summary: 'Eye gazing is a simple yet powerful ritual for your baby’s brain development.',
    about: ['Taking a moment to gaze into your baby’s eyes can boost their brain development.'],
    pointsTitle: 'Eye gazing helps',
    points: ['Strengthen emotional bonds', 'Develop social skills', 'Enhance cognitive development'],
  },
  8: {
    tags: ['6-9 months', 'Babbling', 'Language'],
    summary: 'When your baby babbles, respond: it builds language and brain growth.',
    about: [
      'This video starts Chaittali’s reel series of activities for 6-9 month olds.',
      'By responding to your baby’s babbles, you are building a strong foundation for language development and cognitive growth.',
    ],
    pointsTitle: 'Why respond to babbles',
    points: ['Boosts language skills', 'Develops communication skills', 'Enhances brain growth'],
  },
  9: {
    tags: ['6-9 months', 'Toys', 'Sensory play'],
    summary: 'The right toys boost motor skills, hand-eye coordination and sensory development at 6-9 months.',
    about: [
      'At this stage babies are curious explorers. They love touching, mouthing, banging, shaking and discovering new textures.',
      'Simple is best: babies don’t need fancy toys, just safe, engaging ones that let them explore the world around them.',
    ],
    pointsTitle: 'Toys to have at 6-9 months',
    points: [
      'Soft rattles and teethers: for grasping and soothing gums',
      'Stacking cups and rings: motor skills and problem-solving',
      'Musical toys: rhythm and cause-effect learning',
      'Baby-safe mirror: self-recognition and social development',
      'Cloth or board books: colourful visuals spark imagination',
      'Soft blocks: safe for building and knocking down',
      'Sensory balls: textures and colours for endless exploration',
      'Cause and effect toy, object permanence toy, and a ball to roll',
    ],
  },
  10: {
    tags: ['6-9 months', 'Shadow play', 'Creativity'],
    summary: 'Shadow play is more than fun: it can boost your child’s brain development.',
    about: ['Chaittali shares what shadow play enhances, and invites parents to book a one-on-one consultation to start their child’s brain development journey.'],
    pointsTitle: 'Shadow play enhances',
    points: ['Cognitive skills', 'Creativity', 'Problem-solving'],
  },
  11: {
    tags: ['6-9 months', 'Cause and effect', 'Toys'],
    summary: 'Cause and effect toys teach babies that their actions have results.',
    about: ['These toys help babies learn that their actions have consequences, promoting problem-solving, cognitive development and hand-eye coordination.'],
    pointsTitle: 'Examples of cause and effect toys',
    points: ['Pop-up toys', 'Musical instruments', 'Rolling balls', 'Sensory toys with sounds or lights', 'Push-pull toys'],
  },
  12: {
    tags: ['6-9 months', 'Sensory play', 'Focus'],
    summary: 'Ten minutes a day of interactive sensory play can replace passive play.',
    about: ['Stressed about keeping your 6-9 month old engaged? Chaittali suggests switching to interactive sensory play for just 10 minutes a day.'],
    pointsTitle: 'Sensory play',
    points: ['Boosts imagination', 'Improves focus', 'Enhances creativity', 'Replaces passive play'],
  },
  13: {
    tags: ['6-9 months', 'Right brain method', 'Early learning'],
    summary: 'Don’t wait for your baby to speak: by 6-9 months their brain is absorbing like a sponge.',
    about: [
      'Most parents wait until their child starts talking to begin real learning. Chaittali explains that by 6-9 months a baby’s brain is absorbing everything like a sponge, even without words, and waiting too long misses this golden window.',
      'Babies learn through images, rhythm and repetition, and teaching this way helps their brain build memory and recognition much faster.',
      'Her example: show your baby quick picture cards of animals while saying the names in a sing-song voice. They can’t say the words yet, but their brain is storing the images and sounds, creating early memory links.',
    ],
    pointsTitle: 'Key ideas',
    points: [
      'A 6-9 month old’s brain absorbs everything, even without words',
      'Babies learn through images, rhythm and repetition',
      'Quick picture cards with sing-song names create early memory links',
    ],
  },
  14: {
    tags: ['6-9 months', 'Flashcards', 'Focus and memory'],
    summary: 'Right brain flashcards can boost your baby’s focus in just 2 minutes a day.',
    about: ['If your 6-9 month old gets bored with toys quickly, Chaittali’s answer is right brain flashcards, the best tool for right brain development in her view.'],
    pointsTitle: 'How to use them',
    points: ['Use colorful, real-life pictures', 'Show them quickly, 1-2 seconds per card', 'Use a cheerful voice and keep your baby engaged', 'Result: more focus, faster recognition and stronger memory pathways'],
  },
}

const withDetails = (videos, details) => videos.map((v) => ({ ...v, ...details[v.n] }))

export const seriesList = [
  {
    id: 'brain',
    name: 'Brain Development Series',
    short: 'Brain Development',
    ratio: '540 / 960',
    blurb: 'How everyday play, movement, music and talk build your child’s brain. Start with the intro, then watch in order.',
    videos: withDetails(brainSeries, brainDetails),
  },
  {
    id: '0-9-months',
    name: '0-9 Months Video Series',
    short: '0-9 Months',
    ratio: '540 / 710',
    blurb: 'Simple activities for your baby’s first nine months: newborn bonding and senses at 0-3 months, then language, toys and play at 6-9 months.',
    videos: withDetails(zeroNineSeries, zeroNineDetails),
  },
]

export const findSeries = (id) => seriesList.find((s) => s.id === id) || seriesList[0]
