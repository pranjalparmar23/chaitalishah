// Scripted assistant: no live AI. The first matching intent wins, so order matters.
// Answers are rendered in ChatAnswers.jsx and only use facts that are on the website.
export const INTENTS = [
  { id: 'greeting', test: /\b(hi|hello|hey|namaste|hii)\b/ },
  { id: 'call', test: /(call|book|clarity|appointment|consult|meet|talk|schedule)/ },
  { id: 'pillars', test: /(pillar|7 pillar|seven)/ },
  { id: 'method', test: /(ritual|method|15|minute|daily|routine|plan)/ },
  { id: 'start', test: /(start|when|age|old|baby|newborn|toddler|expect|pregnan|garbha|0.?3)/ },
  { id: 'about', test: /(who|chaitali|founder|about|story|mom|background|mba)/ },
  { id: 'achievements', test: /(achiev|award|arbiter|federation|memory|champion|certif|trainer)/ },
  { id: 'series', test: /(series|reel|video|watch|instagram|youtube|follow)/ },
  { id: 'reviews', test: /(review|testimonial|parent say|feedback|result)/ },
  { id: 'pricing', test: /(price|fee|cost|how much|charge|class|batch|course|program|enrol|join)/ },
  { id: 'carnival', test: /(carnival|nagher|samaj)/ },
  { id: 'thanks', test: /(thank|thanks|great|nice|awesome)/ },
]

export const CHIPS = [
  'What is the 15-minute ritual?',
  'The 7 pillars',
  'Free clarity call',
  'Who is Chaitali?',
  'When should I start?',
]

export function findIntent(question) {
  const q = String(question).toLowerCase()
  const hit = INTENTS.find((i) => i.test.test(q))
  return hit ? hit.id : 'fallback'
}
