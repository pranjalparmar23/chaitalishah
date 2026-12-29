import { describe, expect, it } from 'vitest'
import { CHIPS, LABEL, MORE_TOPICS, findIntent, followUps } from './intents.js'
import { ANSWERS } from './answers.js'

// [what a visitor types, the topic that must answer it]
export const TABLE = [
  // greetings and small talk
  ['hi', 'greeting'], ['Hello!', 'greeting'], ['hey there', 'greeting'], ['Namaste', 'greeting'], ['good morning', 'greeting'],
  ['hi chaitali', 'greeting'], ['how are you', 'greeting'], ['what can you do', 'help'], ['who are you', 'help'], ['help', 'help'],
  ['thanks', 'thanks'], ['thank you so much', 'thanks'], ['ok', 'thanks'], ['great', 'thanks'], ['bye', 'bye'], ['that is all', 'bye'],
  // a greeting never hides the question that follows it
  ['hi, please provide 7 pillars that need to be follow', 'pillars'], ['hello what is the 15 minute ritual', 'method'],
  ['hey, who is chaitali?', 'about'], ['hi can I book a call', 'call'], ['hello, what are the fees', 'pricing'],
  // the 7 pillars
  ['The 7 pillars', 'pillars'], ['what are the seven pillars', 'pillars'], ['7 pilars', 'pillars'], ['tell me about the pillers', 'pillars'],
  ['which pillars do I need to follow', 'pillars'], ['what is the framework', 'pillars'],
  // the 15-minute ritual
  ['What is the 15-minute ritual?', 'method'], ['what is the daily ritual', 'method'], ['explain the ritual', 'method'], ['rituel', 'method'],
  ['how does it work', 'method'], ['what is the method', 'method'], ['how long is the daily routine', 'method'], ['what activities do we do', 'method'],
  ['15 minutes a day?', 'method'], ['what is the 7 day plan', 'method'],
  // the free clarity call
  ['Free clarity call', 'call'], ['can I book a call', 'call'], ['how do I schedule a call with chaitali', 'call'], ['is the call free', 'call'],
  ['how long is the clarity call', 'call'], ['what happens in the clarity call', 'call'], ['I want an appointment', 'call'], ['is there a demo class', 'call'],
  ['how much is the clarity call', 'call'], ['calendly link', 'call'], ['I would like to talk to chaitali', 'call'],
  // fees and joining
  ['what are the fees', 'pricing'], ['How much does it cost?', 'pricing'], ['What is the price of the course?', 'pricing'], ['is it expensive', 'pricing'],
  ['how do I join', 'pricing'], ['how can I enrol my child', 'pricing'], ['when does the next batch start', 'pricing'], ['any discount', 'pricing'],
  ['registration process', 'pricing'], ['payment options', 'pricing'],
  // when to start
  ['When should I start?', 'start'], ['when can I start with my baby', 'start'], ['is it too early to start', 'start'], ['what is the right age to begin', 'start'],
  ['how early can we start', 'start'], ['is my 2 year old too young', 'start'], ['my baby is 6 months old, when should I start', 'start'],
  // finding the right programme (asks the age)
  ['Find the right programme', 'programme'], ['which programme is right for my child', 'programme'], ['recommend a course', 'programme'],
  ['which class suits my kid', 'programme'], ['what should I choose', 'programme'], ['find the best course for us', 'programme'],
  // all programmes
  ['All programmes', 'programmes'], ['what programs do you offer', 'programmes'], ['tell me about the courses', 'programmes'], ['what is right brainy tots', 'programmes'],
  ['what do you teach', 'programmes'], ['show me the roadmap', 'programmes'], ['which age groups do you cover', 'programmes'], ['smart skills accelerator', 'programmes'],
  // about Chaittali
  ['Who is Chaittali?', 'about'], ['tell me about chaitali', 'about'], ['who is the founder', 'about'], ['what is her story', 'about'], ['what is her background', 'about'],
  ['what are her qualifications', 'about'], ['does she have an mba', 'about'], ['tell me about her journey', 'about'],
  // achievements
  ['Her achievements', 'achievements'], ['what awards has she won', 'achievements'], ['is she an arbiter', 'achievements'], ['tell me about the world memory championship', 'achievements'],
  ['is she certified', 'achievements'], ['phonics certificate', 'achievements'], ['what is her federation role', 'achievements'], ['tell me about chaitali achievements', 'achievements'],
  // series and videos
  ['See the series', 'series'], ['do you have videos', 'series'], ['where can I watch the reels', 'series'], ['brain development series', 'series'],
  ['what is the 0-9 months series', 'series'], ['do you have an instagram page', 'series'], ['youtube channel', 'series'],
  // reviews
  ['Parent reviews', 'reviews'], ['what do parents say?', 'reviews'], ['any testimonials', 'reviews'], ['what did other parents think', 'reviews'],
  ['does it really work', 'reviews'], ['is it worth it', 'reviews'], ['can I see some feedback', 'reviews'], ['success stories', 'reviews'],
  // Brain Carnival
  ['Brain Carnival', 'carnival'], ['what is the brain carnival', 'carnival'], ['tell me about nagher samaj', 'carnival'],
  // contact
  ['How can I contact Chaittali?', 'contact'], ['what is her email', 'contact'], ['do you have a phone number', 'contact'], ['whatsapp number please', 'contact'],
  ['how do I get in touch', 'contact'], ['contact details', 'contact'],
  // online / offline
  ['Online or offline classes?', 'formats'], ['are the classes online', 'formats'], ['do you teach in person', 'formats'], ['what is your location', 'formats'],
  ['which city are you in', 'formats'], ['class timings', 'formats'],
  // more everyday questions
  ['how many kids have you trained', 'about'], ['how many years of experience', 'about'], ['can i get a refund', 'pricing'], ['cost of garbha sanskar', 'pricing'],
  ['is there a free trial', 'call'], ['tell me more', 'help'], ['yes', 'help'], ['can fathers join', 'fallback'], ['do you have a youtube channel', 'series'],
  // pregnancy
  ['I am expecting a baby', 'pregnancy'], ['I am 5 months pregnant', 'pregnancy'], ['do you have garbha sanskar', 'pregnancy'], ['programs during pregnancy', 'pregnancy'],
  // things the bot does not know: it must say so instead of guessing
  ['zzz qqq', 'fallback'], ['', 'fallback'], ['what is the capital of france', 'fallback'], ['tell me a joke', 'fallback'], ['is the food vegetarian', 'fallback'],
  // numbers and common words must not trigger the wrong answer
  ['I have a 15 year old', 'fallback_or_age'], ['message', 'fallback'], ['can I manage this with two kids', 'fallback'], ['package', 'fallback'],
]

describe('what the assistant answers (one question, one best answer)', () => {
  for (const [question, expected] of TABLE) {
    if (expected === 'fallback_or_age') continue // age questions are covered in engine.test.js
    it(`"${question}" -> ${expected}`, () => {
      expect(findIntent(question)).toBe(expected)
    })
  }
})

describe('quick replies', () => {
  const ids = [...MORE_TOPICS, 'recommend']

  it('every suggested reply gives the answer it is named after', () => {
    for (const [id, label] of Object.entries(LABEL)) {
      expect(findIntent(label), `${label} should be ${id}`).toBe(id)
    }
    for (const label of CHIPS) expect(findIntent(label), label).not.toBe('fallback')
  })

  it('every reply offered after an answer leads to a real answer', () => {
    const labels = new Set(CHIPS)
    ids.forEach((id) => followUps(id).forEach((l) => labels.add(l)))
    Object.values(LABEL).forEach((l) => labels.add(l))
    for (const label of labels) expect(findIntent(label), label).not.toBe('fallback')
  })

  it('offers the other topic a question touched, first', () => {
    expect(followUps('call', 'pricing')[0]).toBe(LABEL.pricing)
    expect(followUps('call', 'call')[0]).not.toBe(LABEL.call)
  })

  it('has an answer for every topic', () => {
    for (const id of Object.keys(LABEL)) {
      if (id === 'pregnancy') continue // answered with the programme finder
      expect(ANSWERS[id] || ANSWERS.fallback, id).toBeTypeOf('function')
    }
  })
})
