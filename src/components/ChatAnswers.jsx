import { Link } from 'react-router-dom'
import { BOOK_URL, site } from '../data/content.js'

const Book = ({ children }) => (
  <a href={BOOK_URL} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
)

const ANSWERS = {
  greeting: () => (
    <>
      Hi, lovely to meet you! I can tell you about the Right Brain Ritual Method, the free clarity call, or
      Chaitali’s story. What would you like to know?
    </>
  ),
  call: () => (
    <>
      The free clarity call is <b>20 minutes</b>. Chaitali learns about your child and your day, shows you where the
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
      The <b>Right Brain Ritual Method</b> is a simple 15-minute daily plan built on the 7 pillars. It runs as a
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
      Chaitali Shah is the founder of the Right Brain Ritual Method and of Right Brainy Tots®. She holds an MBA in
      HR, has worked in brain development for 6+ years, and has trained 1,000+ children. Her journey began as a
      confused new mom with no plan. Read it all on the <Link to="/about">About page</Link>.
    </>
  ),
  achievements: () => (
    <>
      Chaitali is an Executive Member of the Memory Sports Federation of India and has served as an Official Arbiter
      at the World Memory Championship (2023 and 2025) and the National Memory Championship 2024. See more on the{' '}
      <Link to="/achievements">Achievements page</Link>.
    </>
  ),
  series: () => (
    <>
      There are 30+ short reels covering Chaitali’s story, parent questions and quick fixes.{' '}
      <Link to="/series">Browse the series</Link> or follow her on <Book>Instagram</Book>.
    </>
  ),
  reviews: () => (
    <>
      Parents mention sharper memory, more imagination and more confidence in their children. Read their words on
      the <Link to="/reviews">Reviews page</Link>.
    </>
  ),
  pricing: () => (
    <>
      I don’t have fees or batch dates here, and I don’t want to guess. The best way is a free 20-minute call where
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
  fallback: () => (
    <>
      I’m not sure about that one. For anything personal to your child, a free 20-minute call with Chaitali is the
      best way. <Book>Book it here →</Book>
      <br />
      <br />
      Or try one of the topics below.
    </>
  ),
}

export default function Answer({ id }) {
  const render = ANSWERS[id] || ANSWERS.fallback
  return render()
}
