// The Series page and the video detail pages are built from this file.
// Summaries, descriptions and takeaways restate what each Instagram video's own caption says.
import { brainSeries, pregnancySeries } from './content.js'

const brainDetails = {
  1: {
    tags: ['Right brain', 'Left brain', 'Whole-brain'],
    summary: 'What happens when a child’s logical left brain and creative right brain work together.',
    about: [
      'Chaitali opens the series with one idea: when you balance the left brain (logic and analysis) with the right brain (creativity and intuition), you unlock a whole new level of cognitive abilities.',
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
      'Chaitali explains that by age 3, up to 90% of these neurons can be lost if they are not stimulated. That is where Right Brain Education comes in: a nurturing environment that stimulates creativity, imagination and critical thinking helps children reach their full potential.',
      'The video ends with a question for parents: do you believe right brain education can help unlock your child’s hidden potential?',
    ],
    pointsTitle: 'Key ideas',
    points: [
      'Babies are born with over 100 billion neurons.',
      'Chaitali says up to 90% can be lost by age 3 if they are not stimulated.',
      'Creativity, imagination and critical thinking activities help children grow.',
    ],
  },
  3: {
    tags: ['Movement', 'Physical activity', 'Focus'],
    summary: 'How regular physical activity boosts memory, focus and thinking skills.',
    about: [
      'Physical activity is essential for brain development. Chaitali explains that regular exercise boosts cognitive skills, memory and focus, helps children do better in learning, builds self-confidence and self-esteem, and develops social skills and teamwork.',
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
      'Chaitali lists the benefits of talking to your baby: it boosts brain development, enhances language skills and vocabulary, prepares them for reading and learning, strengthens your bond, and encourages social skills.',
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
      'In this video Chaitali shows five simple exercises you can do together at home.',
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
      'Some tunes help you focus while others help you relax, because music has a direct impact on the brain. Chaitali explains that for children the right kind of music can be a game-changer.',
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
      'In under a minute Chaitali shares three simple activities that can have a big impact when you try them with your child.',
    ],
    pointsTitle: 'The 3 ways',
    points: [
      'Play challenging games: puzzles, riddles, art, or doing usual things differently, like holding a brush with the other hand',
      'Encourage your child to narrate their day, a book they read or something they imagined, to build storytelling and expressing thoughts in speech',
      'Mindfulness and meditation: nature walks, sensory bins, fun breathing exercises, calming music, yoga and exercise, which can improve emotional intelligence',
    ],
  },
}

const pregnancyDetails = {
  1: {
    tags: ['Week 5', 'Neural tube', 'Fetal brain'],
    summary: 'In week 5 of pregnancy the neural tube forms, the start of your baby’s brain and spinal cord.',
    about: [
      'During week 5 of pregnancy a tiny miracle happens: the neural tube forms. It will eventually give rise to the brain and spinal cord, setting the stage for a lifetime of learning, creativity and connection.',
      'This is the first video of the Pregnancy Series, where Chaitali explores how a baby’s brain develops and how it shapes the potential of our little ones.',
    ],
    pointsTitle: 'Key ideas',
    points: ['Week 5: the neural tube forms', 'It becomes the brain and spinal cord', 'It sets the stage for the networks of neurons and synapses that follow'],
  },
  2: {
    tags: ['Hearing', 'Talking to baby', 'Bonding'],
    summary: 'Your baby starts hearing early in pregnancy and learns to know your voice.',
    about: ['Your baby is listening in the womb. Chaitali shares the timeline and encourages moms-to-be to talk, sing and read to their baby.'],
    pointsTitle: 'The timeline',
    points: ['Week 8: hearing starts', 'Week 16: baby tunes in', 'Week 24: baby knows your voice', 'Talk, sing and read to your baby'],
  },
  3: {
    tags: ['Stress', 'Calm', 'Mom’s wellbeing'],
    summary: 'A mother’s stress reaches her baby, so calming the mind protects a healthy start.',
    about: ['Mom’s stress means stress for the baby’s brain too. Chaitali’s message is to calm the mind and nurture a healthy start, and the original post offers a list of affirmations for expecting moms.'],
    pointsTitle: 'Key idea',
    points: ['Calm the mind to nurture a healthy start for your baby'],
  },
  4: {
    tags: ['Pregnancy mistakes', 'Nutrition', 'Healthy habits'],
    summary: 'Five common pregnancy mistakes to avoid, and healthier swaps.',
    about: [
      'Chaitali lists five common mistakes that can affect your baby’s health, and then suggests healthier alternatives.',
      'The alternatives: soothing herbal teas, brain-boosting foods like nuts, leafy greens and eggs, natural cleaning products, and mindful meditation.',
    ],
    pointsTitle: 'The 5 mistakes',
    points: ['Alcohol and smoking', 'Excessive caffeine', 'Junk food', 'Toxic cleaning products and pesticides', 'Stress'],
  },
  5: {
    tags: ['Sleep', 'Fetal brain', 'Wellness'],
    summary: 'Good sleep supports your baby’s brain development.',
    about: ['Your body and baby are working hard, so rest matters. Chaitali encourages moms-to-be to prioritise sleep and lists what it does for you and your baby.'],
    pointsTitle: 'Benefits of sleep in pregnancy',
    points: ['Supports fetal brain development', 'Regulates stress hormones', 'Prepares your body for motherhood'],
  },
  6: {
    tags: ['Exercise', 'Prenatal yoga', 'Fetal brain'],
    summary: 'How staying active during pregnancy can support your baby’s brain and your own wellbeing.',
    about: [
      'Exercise during pregnancy is beneficial for both mom and baby. Chaitali notes that regular physical activity can improve fetal brain development, enhance cognitive function in children, reduce stress and anxiety, boost mood and energy, and support a healthy pregnancy and birth.',
      'She reminds moms-to-be to consult their healthcare provider before starting any new exercise routine.',
    ],
    pointsTitle: 'Great exercises she suggests',
    points: ['Prenatal yoga', 'Brisk walking', 'Swimming', 'Low-impact aerobics'],
  },
  7: {
    tags: ['Emotions', 'Mental health', 'Self-care'],
    summary: 'A mother’s emotions during pregnancy can shape her baby’s brain growth.',
    about: [
      'When mom feels calm and happy, her baby’s brain develops in a nurturing environment. Chronic stress or anxiety can affect that development, so Chaitali asks moms-to-be to prioritise their mental health.',
      'Take a deep breath, practise self-care, and know that you are shaping a brighter future for your child.',
    ],
    pointsTitle: 'Key ideas',
    points: ['Calm and happy emotions create a nurturing environment', 'Chronic stress or anxiety can affect brain development', 'Self-care is part of caring for your baby'],
  },
}

const withDetails = (videos, details) => videos.map((v) => ({ ...v, ...details[v.n] }))

export const seriesList = [
  {
    id: 'brain',
    name: 'Brain Development Series',
    short: 'Brain Development',
    blurb: 'How everyday play, movement, music and talk build your child’s brain. Start with the intro, then watch in order.',
    videos: withDetails(brainSeries, brainDetails),
  },
  {
    id: 'pregnancy',
    name: 'Pregnancy Series',
    short: 'Pregnancy',
    blurb: 'How a mother’s habits, emotions and routines shape her baby’s brain before birth.',
    videos: withDetails(pregnancySeries, pregnancyDetails),
  },
]

export const findSeries = (id) => seriesList.find((s) => s.id === id) || seriesList[0]
