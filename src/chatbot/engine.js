// One step of the conversation: what the assistant answers, and whether it is waiting for the child's age.
// Pure and free of the chat window, so the whole flow can be tested with plain text.
import { findIntent, rankIntents, runnerUp, withoutGreeting } from './intents.js'
import { detectAge, parseAge, recommend } from './programmes.js'

// state: { mode: 'normal' | 'age' }  ('age' = we just asked how old the child is)
// returns { id, data, mode, topic, also, age }
//   id     which answer to show (see answers.js)
//   data   the recommendation, for the 'recommend' answer
//   topic  what to call it in the summary for Chaittali
//   also   another topic the question touched, offered as a quick reply
//   age    the age text that led to a recommendation, if any
export function respond(state, text) {
  const mode = state?.mode || 'normal'
  const said = String(text)
  const { rest } = withoutGreeting(said)
  const recommendFor = (a, original) => ({
    id: 'recommend',
    data: { a, stages: recommend(a) },
    mode: 'normal',
    topic: 'programme',
    also: null,
    age: original,
  })

  if (mode === 'age') {
    const a = parseAge(rest || said)
    const id = findIntent(said)
    const real = id !== 'fallback' && id !== 'programme' && id !== 'greeting'
    // A number only counts as an age when the message is not clearly about something else ("15 minute ritual").
    if (a && !real) return recommendFor(a, said)
    if (real) return answer(id, said)
    return { id: 'ageRetry', mode: 'age', topic: 'programme', also: null }
  }

  const age = detectAge(rest || said)
  const top = rankIntents(rest || said)[0]
  // "my 2 year old, when should I start?" is a question about starting, not a request for a programme.
  const otherQuestion = top && top.score >= 4 && top.id !== 'programme' && top.id !== 'programmes'
  if (age && !otherQuestion) return recommendFor(age, said)
  return answer(findIntent(said), said)
}

function answer(id, said) {
  if (id === 'pregnancy') {
    const a = { kind: 'expecting' }
    return { id: 'recommend', data: { a, stages: recommend(a) }, mode: 'normal', topic: 'pregnancy', also: null, age: said }
  }
  return {
    id,
    mode: id === 'programme' ? 'age' : 'normal',
    topic: id,
    also: runnerUp(said),
  }
}
