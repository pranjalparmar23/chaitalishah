import { Link } from 'react-router-dom'
import { BOOK_URL, site } from '../data/content.js'
import { future } from '../data/about.js'

const Book = ({ children }) => (
  <a href={BOOK_URL} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)

const ANSWERS = {
  greeting: () => (
    <>
      Hi, lovely to meet you! I can tell you about the 15-minute daily ritual, the free clarity call, or
      Chaitali’s story. What would you like to know?
    </>
  ),
  call: () => (
    <>
      The free clarity call is <b>30 minutes</b>. Chaitali learns about your child and your day, shows you where the
      gaps are across the 7 pillars, and gives you one activity to start with. If it feels right she will share how
      she can help, and if not, no problem at all.
      <br />
      <br />
      <Book>Book your free call →</Book>
    </>
  ),
  pillars: () => (
    <>
      The 7 pillars cover the whole child:
      <ul>
        {site.pillars.map((p, i) => (
          <li key={p}>
            {i + 1}. {p}
          </li>
        ))}
      </ul>
    </>
  ),
  method: () => (
    <>
      The <b>15-minute daily ritual</b> is a simple daily plan built on the 7 pillars. It runs as a
      7-day plan that covers every pillar and resets every 7 days, so nothing gets missed and home never turns into a
      classroom.
    </>
  ),
  start: () => (
    <>
      You don’t need to wait and you don’t need to look back. Chaitali’s advice to every parent is to start where
      your child is today. She also runs programs for parents of 0 to 3 year olds, and is a Certified Garbha Sanskar
      Trainer. A <Book>clarity call</Book> will match the plan to your child’s age.
    </>
  ),
  about: () => (
    <>
      Chaitali Shah is the founder of Right Brainy Tots®, a pathway to holistic brain development. She holds an MBA in
      HR, has worked in brain development for 6+ years, and has trained 1,000+ children. Her journey began as a
      confused new mom with no plan. Read it all on the <Link to="/about">About page</Link>.
    </>
  ),
  achievements: () => (
    <>
      Chaitali is an Executive Member of the Memory Sports Federation of India and has served as an Official Arbiter
      at the World Memory Championship (2023 to 2025) and the National Memory Championship (2024 to 2026). See more on the{' '}
      <Link to="/achievements">Achievements page</Link>.
    </>
  ),
  series: () => (
    <>
      The Series page has Chaitali’s 8-video Brain Development Series, from the intro to messy play, music and
      brain gym, plus the 14-video 0-9 Months Video Series, from tummy time and eye gazing to toys and flashcards. <Link to="/series">Browse the series</Link> or follow her on{' '}
      <Book>Instagram</Book>.
    </>
  ),
  reviews: () => (
    <>
      Parents talk about more curiosity, better concentration and children who look forward to their classes. Read
      their words on the <Link to="/reviews">Reviews page</Link>.
    </>
  ),
  pricing: () => (
    <>
      I don’t have fees or batch dates here, and I don’t want to guess. The best way is a free 30-minute call where
      Chaitali can suggest what fits your child. <Book>Book it here →</Book>
    </>
  ),
  carnival: () => (
    <>
      The Brain Carnival is Chaitali’s way of giving back to Nagher Samaj, where she grew up. It’s a community event
      where children learn by playing and experimenting.
    </>
  ),
  thanks: () => <>You’re welcome! Anything else I can help with?</>,
  programme: () => (
    <>
      Happy to help you find it. <b>How old is your child?</b> Pick one below, or type an age like “4 years” or “18
      months”. If you’re expecting, just say so.
    </>
  ),
  ageRetry: () => (
    <>
      I didn’t catch that age. Pick one below, or type it like “4 years” or “18 months”. You can also{' '}
      <Book>book a free call</Book> and Chaitali will help you choose.
    </>
  ),
  programmes: () => (
    <>
      Chaitali’s roadmap runs from pregnancy to 9 years and beyond:
      <ul>
        {future.stages.map((s) => (
          <li key={s.title}>
            <b>{s.title}</b> ({s.age}){s.status === 'building' ? ', in development' : ''}
          </li>
        ))}
      </ul>
      Say “find the right programme” and I’ll match one to your child’s age. See it all on the{' '}
      <Link to="/about">About page</Link>.
    </>
  ),
  recommend: ({ data }) => {
    const picks = data.stages.map((i) => future.stages[i])
    if (!picks.length) {
      return (
        <>
          That’s outside the ages I know about (pregnancy to 12 years). A free 30-minute call is the best way to
          talk it through with Chaitali. <Book>Book it here →</Book>
        </>
      )
    }
    return (
      <>
        {data.a.kind === 'expecting' ? 'Congratulations! 🌿 For this stage:' : 'For that age, these fit best:'}
        <ul>
          {picks.map((s) => (
            <li key={s.title}>
              <b>{s.title}</b> ({s.age}): {s.d}
              {s.status === 'building' ? ' This one is still in development.' : ''}
            </li>
          ))}
        </ul>
        A free 30-minute call will match it to your child. <Book>Book it here →</Book>
      </>
    )
  },
  fallback: () => (
    <>
      I’m not sure about that one. For anything personal to your child, a free 30-minute call with Chaitali is the
      best way. <Book>Book it here →</Book>
      <br />
      <br />
      Or try one of the topics below.
    </>
  ),
}

export default function Answer({ id, data }) {
  const render = ANSWERS[id] || ANSWERS.fallback
  return render({ data })
}
