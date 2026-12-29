// Scripted assistant: no live AI. Every question is cleaned up (case, punctuation, common typos) and scored
// against each topic. The topic with the best score gets the one answer, and the runner-up is offered as a
// quick reply. A greeting only counts when it is the whole message, so "hi, what are the 7 pillars?" is a
// question about the pillars. Answers live in answers.js and only use facts that are on the website.

// Words worth rescuing from a typo (a word is only changed when it is one letter away from one of these).
const VOCAB = [
  'pillars', 'pillar', 'ritual', 'routine', 'programme', 'programmes', 'program', 'programs', 'course', 'courses',
  'classes', 'clarity', 'appointment', 'consultation', 'achievements', 'achievement', 'certificate', 'certified',
  'reviews', 'testimonials', 'testimonial', 'carnival', 'pregnancy', 'pregnant', 'expecting', 'newborn', 'toddler',
  'pricing', 'schedule', 'instagram', 'youtube', 'series', 'videos', 'founder', 'chaitali', 'chaittali', 'garbha', 'sanskar',
  'arbiter', 'memory', 'phonics', 'contact', 'whatsapp', 'online', 'offline', 'location', 'recommend', 'suitable',
  'admission', 'registration', 'feedback', 'framework', 'method', 'daily', 'minutes', 'minute', 'booking', 'calendly',
]
const KNOWN = new Set(VOCAB)

// Edit distance where swapping two neighbouring letters counts as one change.
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)])
  for (let j = 0; j <= b.length; j += 1) d[0][j] = j
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1)
    }
  }
  return d[a.length][b.length]
}

function fixTypo(word) {
  if (word.length < 5 || KNOWN.has(word) || /\d/.test(word)) return word
  const near = VOCAB.find((v) => Math.abs(v.length - word.length) <= 1 && distance(word, v) === 1)
  return near || word
}

export function normalise(input) {
  const s = String(input)
    .toLowerCase()
    .replace(/[’‘`´']/g, '')
    .replace(/(\d)([a-z])/g, '$1 $2')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
  return s
    .split(' ')
    .map(fixTypo)
    .join(' ')
}

const GREETING_WORDS = /^(?:(?:hi+|hello+|hey+|hii+|helo|namaste|namaskar|hola|good (?:morning|afternoon|evening|day)|greetings)\b\s*(?:there|team|everyone|chaitt?ali|ma am|mam|madam|ji)?\s*)+/

// Weights: 4 = a clear phrase, 3 = a clear word, 1 = a hint. A topic needs 3 or more to win.
const RULES = {
  pillars: [[/\b(?:7|seven) pillars?\b/, 5], [/\bpillars?\b/, 4], [/\bframework\b/, 3]],
  method: [
    [/\britual\b/, 4], [/\broutine\b/, 3], [/\b15 minutes?\b/, 4], [/\bdaily (?:plan|activity|activities|routine|practice)\b/, 4],
    [/\b7 day\b/, 3], [/\bhow (?:does )?(?:it|this|the method|the program\w*) works?\b/, 4], [/\bhow does (?:it|this) work\b/, 4],
    [/\bmethod\b/, 3], [/\bapproach\b/, 3], [/\bactivities\b/, 3],
  ],
  start: [
    [/\bwhen (?:should|can|do|to|shall) (?:i |we )?(?:start|begin)\b/, 4], [/\bwhen to start\b/, 4], [/\bhow (?:early|soon)\b/, 4],
    [/\btoo (?:early|late)\b/, 4], [/\b(?:right|best|ideal|starting|minimum) age\b/, 4], [/\bwhat age\b/, 4], [/\bwhich age\b/, 3],
    [/\bhow old (?:should|can|must|does)\b/, 4], [/\bage to start\b/, 4], [/\bnever too\b/, 3], [/\btoo (?:young|small|little|old)\b/, 4], [/\bstart early\b/, 3],
  ],
  about: [
    [/\bwho (?:is|are|r) (?:chaitt?ali|she|her|you|the founder)\b/, 5], [/\bwho is this\b/, 3], [/\babout (?:her|chaitt?ali|you|yourself|the founder)\b/, 3],
    [/\bfounder\b/, 3], [/\bher story\b/, 4], [/\bstory\b/, 3], [/\bbackground\b/, 3], [/\bqualification\w*\b/, 3], [/\bmba\b/, 3],
    [/\bjourney\b/, 3], [/\bbiography\b|\bbio\b/, 3], [/\bchaitt?ali\b/, 1], [/\bhow many (?:kids|children|students|families)\b/, 4], [/\bhow many years\b/, 4], [/\bexperience\b/, 3], [/\bexperience of (?:chaitt?ali|her)\b/, 3],
  ],
  achievements: [
    [/\bachievements?\b/, 4], [/\bawards?\b/, 4], [/\barbiter\b/, 4], [/\bfederation\b/, 3], [/\bchampionship\b/, 4],
    [/\bmemory (?:sports?|championship)\b/, 4], [/\bmsfi\b|\bwmc\b|\bnmc\b/, 4], [/\bcertificate\w*\b|\bcertified\b|\bcertification\b/, 3],
    [/\bphonics\b/, 4], [/\btrainer\b/, 3], [/\brecogni\w+\b/, 3], [/\bcredentials?\b/, 4],
  ],
  series: [
    [/\bseries\b/, 4], [/\breels?\b/, 4], [/\bvideos?\b/, 4], [/\bwatch\b/, 3], [/\binstagram\b/, 3], [/\byoutube\b/, 3],
    [/\bepisodes?\b/, 4], [/\bfollow (?:her|chaitt?ali)\b/, 3], [/\bcontent\b/, 2], [/\b0 9 months\b/, 4], [/\bbrain development series\b/, 4],
  ],
  reviews: [
    [/\breviews?\b/, 4], [/\btestimonials?\b/, 4], [/\bfeedback\b/, 4], [/\bparents? (?:say|said|think|feel|feels|says)\b/, 5],
    [/\bwhat (?:do|did|are) (?:other )?(?:parents|people|mothers|moms)\b/, 5], [/\bother parents\b/, 3], [/\bsuccess stor\w+\b/, 4],
    [/(?<!how )\bdoes (?:it|this) (?:really )?work\b/, 4], [/\bworth it\b/, 3], [/\bresults?\b/, 3], [/\btrust\w*\b|\bgenuine\b|\breliable\b|\bproof\b/, 3],
  ],
  carnival: [[/\bcarnival\b/, 5], [/\bnagher\b/, 4], [/\bsamaj\b/, 4]],
  pricing: [
    [/\bhow much\b/, 4], [/\b(?:price|prices|pricing|fee|fees|cost|costs|charge|charges)\b/, 4], [/\bpayments?\b|\bpay\b/, 3],
    [/\b(?:expensive|cheap|afford\w*|discount|refund)\b/, 3], [/\bbatch(?:es)?\b/, 3], [/\bhow (?:do|can) (?:i|we) (?:join|enrol|enroll|register|sign up)\b/, 4],
    [/\b(?:enrol|enroll|enrolment|enrollment|admission|register|registration|sign up|joining)\b/, 3], [/\b(?:want|like|wish|hoping|planning) to join\b/, 4], [/\bjoin\b/, 2],
  ],
  call: [
    [/\bclarity\b/, 4], [/\bfree (?:call|session|consultation|consult)\b/, 5], [/\bcall\b/, 3], [/\b(?:appointment|consultation|consult|calendly|booking|book|schedule)\b/, 3],
    [/\b(?:talk|speak) (?:to|with)\b/, 3], [/\b(?:demo|trial)\b/, 3], [/\bmeeting\b/, 3],
  ],
  contact: [
    [/\bphone\b|\bwhatsapp\b|\bmobile number\b/, 4], [/\bcontact\b/, 4], [/\bemail\b/, 3], [/\bget in touch\b/, 4], [/\breach (?:you|her|out)\b/, 4],
    [/\bhow (?:can|do) (?:i|we) (?:contact|reach)\b/, 5], [/\bphone number\b/, 4],
  ],
  formats: [
    [/\bonline\b/, 4], [/\boffline\b/, 4], [/\bin person\b/, 4], [/\bzoom\b|\bvirtual\b|\bdigital\b/, 3], [/\bfrom home\b|\bat home\b/, 2],
    [/\b(?:location|address|venue|centre|center|city|timings?|timing)\b/, 3], [/\bwhere (?:are|is|do|can)\b/, 3], [/\bwhich city\b/, 4],
  ],
  pregnancy: [
    [/\bpregnan\w+\b/, 4], [/\bconscious (?:creation )?hub\b|\btagmango\b/, 5], [/\bexpecting\b/, 4], [/\bgarbh\w*\b/, 4], [/\bgarbha sanskar\b/, 5], [/\bdue date\b/, 4], [/\bbaby bump\b/, 4],
    [/\bplanning (?:a|for a) baby\b|\bplanning to conceive\b|\btrying to conceive\b/, 4], [/\bbefore birth\b|\bwomb\b/, 4],
  ],
  programme: [
    [/\b(?:right|best|suitable|perfect|ideal) (?:program\w*|course|class\w*|batch)\b/, 5], [/\bwhich (?:program\w*|course|class\w*|batch)\b/, 5],
    [/\bfind (?:the |a |my )?(?:right |best )?(?:program\w*|course|class\w*)\b/, 5], [/\brecommend\w*\b/, 4], [/\bwhich one\b/, 3],
    [/\bsuit\w*\b/, 2], [/\bwhat should (?:i|we) (?:do|choose|pick|take|start with)\b/, 4], [/\bwhere (?:should|do) (?:i|we) start\b/, 4],
  ],
  programmes: [
    [/\bprogram\w*\b/, 3], [/\bcourses?\b/, 3], [/\bclasses\b|\bclass\b/, 3], [/\broadmap\b/, 4], [/\boffer\w*\b/, 3], [/\bright brainy tots\b/, 4],
    [/\bwhat (?:do|does) (?:you|she|chaitt?ali) (?:teach|offer|do)\b/, 4], [/\bwhat (?:is|are) (?:offered|taught)\b/, 4], [/\bage groups?\b/, 4],
    [/\bsmart skills\b|\bearly brain development\b/, 4],
  ],
}

// Quick topics: only when the whole message is this, so they never hijack a real question.
const WHOLE = {
  help: /^(?:tell me more|more|yes|yes please|sure|i am interested|interested|im interested|go on|continue|help|menu|options|topics|what can you do|what do you do|how can you help(?: me)?|what can i ask|who are you|what are you|are you a bot|are you real|are you human)$/,
  thanks: /^(?:thanks?|thank you(?: so much| very much)?|thx|ty|great|nice|awesome|perfect|cool|ok|okay|got it|wonderful|lovely|good|super|fine|alright|nice one|sounds good)$/,
  bye: /^(?:bye|bye bye|goodbye|see you|see ya|take care|thats all|that is all|nothing|nothing else|no thanks|no thank you|no)$/,
}

// Same score, more specific topic first.
const PRIORITY = [
  'pillars', 'method', 'carnival', 'reviews', 'series', 'achievements', 'contact', 'call', 'pricing', 'pregnancy', 'formats', 'start',
  'programme', 'about', 'programmes',
]

// Every topic that scores 3 or more, best first.
export function rankIntents(question) {
  const q = normalise(question)
  if (!q) return []
  const scored = []
  for (const id of PRIORITY) {
    const score = RULES[id].reduce((sum, [re, w]) => (re.test(q) ? sum + w : sum), 0)
    if (score >= 3) scored.push({ id, score })
  }
  // "cost of garbha sanskar" asks about the cost: a plain subject word never outranks what is being asked.
  const asked = scored.some((x) => ['pricing', 'call', 'contact', 'formats', 'start'].includes(x.id) && x.score >= 4)
  scored.forEach((x) => {
    if (x.id === 'pregnancy' && asked) x.score = 3
  })
  return scored.sort((a, b) => b.score - a.score || PRIORITY.indexOf(a.id) - PRIORITY.indexOf(b.id))
}

// `rest` is what is left of a message once a leading greeting is removed ('' for a lone greeting).
export function withoutGreeting(question) {
  const q = normalise(question)
  return { q, rest: q.replace(GREETING_WORDS, '').trim(), greeted: GREETING_WORDS.test(q) }
}

export function findIntent(question) {
  const { q, rest, greeted } = withoutGreeting(question)
  if (!q) return 'fallback'
  if (greeted && !rest) return 'greeting'
  if (/^(?:how are you|hows it going|whats up|how do you do)$/.test(rest)) return 'greeting'
  for (const [id, re] of Object.entries(WHOLE)) if (re.test(rest)) return id
  const ranked = rankIntents(rest)
  return ranked.length ? ranked[0].id : 'fallback'
}

// The best other topic the message also touched, so it can be offered as a quick reply.
export function runnerUp(question) {
  const { rest } = withoutGreeting(question)
  const ranked = rankIntents(rest)
  return ranked.length > 1 && ranked[1].score >= 4 ? ranked[1].id : null
}

export const CHIPS = [
  'What is the 15-minute ritual?',
  'The 7 pillars',
  'Free clarity call',
  'Who is Chaittali?',
  'When should I start?',
  'Find the right programme',
]

// A quick-reply label for each topic. Typing the label must give the same answer (see the tests).
export const LABEL = {
  method: 'What is the 15-minute ritual?',
  pillars: 'The 7 pillars',
  call: 'Free clarity call',
  about: 'Who is Chaittali?',
  start: 'When should I start?',
  programme: 'Find the right programme',
  programmes: 'All programmes',
  achievements: 'Her achievements',
  reviews: 'Parent reviews',
  carnival: 'Brain Carnival',
  series: 'See the series',
  pricing: 'Fees and joining',
  contact: 'How can I contact Chaittali?',
  formats: 'Online or offline classes?',
  pregnancy: 'I am expecting a baby',
}

// Quick replies offered after each answer.
const MORE = {
  call: ['Find the right programme', 'What is the 15-minute ritual?', 'Who is Chaittali?'],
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
  carnival: ['Who is Chaittali?', 'See the series', 'Free clarity call'],
  contact: ['Free clarity call', 'Find the right programme', 'Who is Chaittali?'],
  formats: ['Free clarity call', 'All programmes', 'Find the right programme'],
  thanks: CHIPS,
  greeting: CHIPS,
  help: CHIPS,
  bye: [],
  fallback: ['Free clarity call', 'Find the right programme', 'What is the 15-minute ritual?', 'Who is Chaittali?'],
}

export function followUps(id, alsoAbout) {
  const base = MORE[id] || CHIPS
  const extra = alsoAbout && LABEL[alsoAbout] && alsoAbout !== id ? [LABEL[alsoAbout]] : []
  return [...new Set([...extra, ...base])].slice(0, 4)
}

export const MORE_TOPICS = Object.keys(MORE)
