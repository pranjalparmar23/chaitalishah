// Scripted assistant: no live AI. The first matching intent wins, so order matters.
// Answers are rendered in ChatAnswers.jsx and only use facts that are on the website.
export const INTENTS = [
  { id: 'greeting', test: /\b(hi|hello|hey|namaste|hii)\b/ },
  { id: 'pricing', test: /(price|fee|cost|how much|charge|batch|enrol|join|payment)/ },
  { id: 'programme', test: /((right|best|which|suit|find|recommend).*(program|course|class|batch))|recommend|which one/ },
  { id: 'programmes', test: /(program|course|class|roadmap|offer)/ },
  { id: 'call', test: /(call|book|clarity|appointment|consult|meet|talk|schedule)/ },
  { id: 'pillars', test: /(pillar|7 pillar|seven)/ },
  { id: 'method', test: /(ritual|method|15|minute|daily|routine|plan)/ },
  { id: 'start', test: /(start|when|age|old|baby|newborn|toddler|expect|pregnan|garbha|0.?3)/ },
  { id: 'about', test: /(who|chaitali|founder|about|story|mom|background|mba)/ },
  { id: 'achievements', test: /(achiev|award|arbiter|federation|memory|champion|certif|trainer)/ },
  { id: 'series', test: /(series|reel|video|watch|instagram|youtube|follow)/ },
  { id: 'reviews', test: /(review|testimonial|parents? (say|said|think|feel)|what do parents|feedback|result)/ },
  { id: 'carnival', test: /(carnival|nagher|samaj)/ },
  { id: 'thanks', test: /(thank|thanks|great|nice|awesome)/ },
]

export const CHIPS = [
  'What is the 15-minute ritual?',
  'The 7 pillars',
  'Free clarity call',
  'Who is Chaitali?',
  'When should I start?',
  'Find the right programme',
]

// Quick replies offered after each answer. Every label must route to a real answer (see the tests).
const MORE = {
  call: ['Find the right programme', 'What is the 15-minute ritual?', 'Who is Chaitali?'],
  pillars: ['What is the 15-minute ritual?', 'Find the right programme', 'Free clarity call'],
  method: ['The 7 pillars', 'Find the right programme', 'Free clarity call'],
  start: ['Find the right programme', 'What is the 15-minute ritual?', 'Free clarity call'],
  about: ['Her achievements', 'Parent reviews', 'Free clarity call'],
  achievements: ['Parent reviews', 'Brain Carnival', 'Free clarity call'],
  series: ['Parent reviews', 'The 7 pillars', 'Free clarity call'],
  reviews: ['Free clarity call', 'See the series', 'Find the right programme'],
  pricing: ['Free clarity call', 'All programmes', 'Find the right programme'],
  programmes: ['Find the right programme', 'Free clarity call', 'The 7 pillars'],
  recommend: ['Free clarity call', 'All programmes', 'The 7 pillars'],
  carnival: ['Who is Chaitali?', 'See the series', 'Free clarity call'],
  fallback: ['Free clarity call', 'Find the right programme', 'What is the 15-minute ritual?', 'Who is Chaitali?'],
}

export function followUps(id) {
  return MORE[id] || CHIPS
}

export function findIntent(question) {
  const q = String(question).toLowerCase()
  const hit = INTENTS.find((i) => i.test.test(q))
  return hit ? hit.id : 'fallback'
}
