// Site content. Everything shown on the website lives here so it can be edited in one place.
// Facts come from Chaitali's approved brief; keep them in sync with the chatbot answers.

import ps1 from '../assets/series/1.jpg'
import ps2 from '../assets/series/2.jpg'
import ps3 from '../assets/series/3.jpg'
import ps4 from '../assets/series/4.jpg'
import ps5 from '../assets/series/5.jpg'
import ps6 from '../assets/series/6.jpg'
import ps7 from '../assets/series/7.jpg'

export const BOOK_URL='https://calendly.com/chaitalikothari200/30min'; // every "free 20-min call" button points here
export const site={
 name:'Chaitali Shah',
 role:'Founder of Right Brainy Tots',
 lede:'A 7-pillar framework that turns 15 minutes a day into whole-child brain development, from the comfort of your home.',
 brand:'Right Brainy Tots®',bt:'Pathway to Holistic Brain Development',
 nav:[['Home','home'],['About','about'],['Series','series'],['Reviews','reviews'],['Achievements','achievements']],
 cta1:'Book a Free 20-min Clarity Call',cta2:'Watch the Series',
 stats:[['6+','Years in brain development'],['1,000+','Kids trained'],['30+','Video series on brain development']],
 vision:'Creating a revolution by generating mindful parents and educators who give a holistic brain development approach from the comfort of their home',
 cards:[
  {i:'heart',k:'What I believe',l:'Philosophy',t:'Every child is born with extraordinary potential',d:'Every child is born with extraordinary potential. All they need is the right opportunities, guidance and a strong foundation.'},
  {i:'sprout',k:"What I'm building",l:'Mission',t:'A community of mindful parents and teachers',d:'A home-first community for teachers and parents, powered by my 7-pillar framework: a simple 15-minute daily plan.'},
  {i:'users',k:'Who I help',l:'Purpose',t:'Parents ready to start, at any age',d:'New moms, expecting parents, educators, experts and coaches who are ready to help a child grow with holistic brain development.'},
  {i:'spark',k:'How I do it',l:'Method',t:'7 pillars. 15 minutes. Every day.',d:'A 7-day plan that covers every pillar and resets every 7 days, so nothing gets missed and home never turns into a classroom.'}],
 pillars:['Sensory Stimulation','Memory & Thinking','Language','Movement','Feelings & Social','Creative','Math']};
export const reels=[
 {n:3,t:'The moment it turned: my 7 pillars',tk:'My Story',d:'Years of research came together in 7 simple areas that fit into a 15-minute daily plan any parent can follow.'},
 {n:1,t:'I started as a confused mom',tk:'My Story',d:'I did not start as a trainer. I started as a confused mom with one baby and no plan.'},
 {n:2,t:'Looking for a plan',tk:'My Story',d:'Nobody gave me a plan, so I read research papers, studied live programs and tried everything at home.'},
 {n:4,t:'My biggest mistake',tk:'My Story',d:'I started when my son was about 5 months old. Here is what I would do from day one.'},
 {n:5,t:'The fear every mom has',tk:'My Story',d:'What if I miss something? How a simple 7-day system took that fear away.'},
 {n:6,t:'My first real win',tk:'My Story',d:'All Indian states at 17 months and about 100 flags at 22 months. The secret came before the technique.'},
 {n:11,t:'Question 1: When should I start?',tk:'Parent Questions',d:'The honest answer to the question I hear from moms the most.'},
 {n:16,t:'Flashcards the right way',tk:'1-Minute Fixes',d:'One small change that makes daily flashcards work better.'},
 {n:19,t:'Music, not a screen',tk:'1-Minute Fixes',d:'Different ragas and kinds of music as a daily brain habit.'},
 {n:25,t:'Inside my 15-minute ritual',tk:'Behind the Scenes',d:'A look at one real day of my 7-pillar, 15-minute plan.'}];
export const reviews=[
 {n:'Mom of a Level 7 student',w:'Joined at age 3, in 2023',t:'Sharper memory, more imagination and more confidence in expressing his thoughts. He loved the memory games, storytelling and the lava game.'},
 {n:'Mom, with Chaitali for 1.5 years',w:'Parent of a young learner',t:'Learning was unstructured and activities felt like a big task. Now we have a proper routine, he loves the activities and wants to discover new things.'},
 {n:'Level 1 mom',w:'Royal School group',t:'My child’s confidence and learning habits improved. I enjoyed the sessions and learned new concepts and tricks myself. Thank you to all the mentors.'},
 {n:'A student from Bonus Batch 1',w:'Shy speaker, now confident',t:'I was very shy to speak in class, even when I was prepared. I tried it here and improved myself.'}];
export const chapters=[
 {t:'Five years ago',d:'I was in Navi Mumbai, training kids offline and working online across India. A simple life with one belief: brain development matters from the very beginning, from birth.'},
 {t:'The hard part',d:'Believing it and doing it are two different things. As a new mom I felt lost. What do I start with? When do I start? When do I switch to something new?'},
 {t:'Learning at home, first',d:'I read research papers, studied many live programs and worked with a right brain brand. Everything I learned, I tried with my own son first. Only when I saw it work did I feel ready to teach other parents.'},
 {t:'My biggest mistake',d:'I started when he was about 5 months old and learned some techniques late. So now I tell every parent: you don’t need to wait, and you don’t need to look back. Start where your child is today.'},
 {t:'What changed',d:'My 7-pillar framework: a 7-day plan that covers every pillar and resets every 7 days. I used to think a parent had to be smart enough to figure it all out. Now I believe that if a parent follows a system, they can get the result they want.'},
 {t:'Why I do this',d:'It helped my son a lot. Over 6 years I have helped 1,000+ kids, and they love learning this way: structured, playful, without being bombarded with facts. Next, I want to help moms do the same at home.'}];
export const values=[
 {i:'repeat',t:'Consistency over intensity',d:'Small daily habits, like one set of flashcards and one new activity, beat big occasional efforts.'},
 {i:'leaf',t:'Structure without pressure',d:'A clear plan for parents, never a classroom at home and never a pile of facts for a child.'},
 {i:'heart',t:'Giving back',d:'I grew up in Nagher Samaj. The Brain Carnival is my small way of returning the love and values I received.'}];
export const achievementGroups=[
 {g:'On the world stage',items:[
  {i:'trophy',t:'Official Arbiter, World Memory Championship 2023',d:'Served as an official arbiter at the world-level championship.',y:'2023'},
  {i:'trophy',t:'Official Arbiter, National Memory Championship 2024',d:'Served as an official arbiter at the national championship.',y:'2024'},
  {i:'trophy',t:'Official Arbiter, World Memory Championship 2025',d:'Served as an official arbiter for the second time at the world-level championship.',y:'2025'}]},
 {g:'What I have built',items:[
  {i:'sprout',t:'Founder, Right Brainy Tots®',d:'Started four years ago as a brand for holistic brain development: Pathway to Holistic Brain Development.',y:'4 yrs'},
  {i:'users',t:'1,000+ children trained',d:'Through offline and online learning, in a structured and playful way.',y:'1,000+'},
  {i:'clock',t:'6+ years in brain development',d:'A long road from a confused new mom to a confident brain coach.',y:'6+ yrs'}]},
 {g:'Training and giving back',items:[
  {i:'book',t:'MBA in Human Resources',d:'Chose passion over a conventional corporate career to nurture the next generation.',y:'MBA'},
  {i:'spark',t:'Certified Phonics Trainer and Memory Trainer',d:'Memory, phonics and early learning, taught with a structured system.',y:'Certified'},
  {i:'heart',t:'Certified Garbha Sanskar Trainer',d:'Educational programs for parents of 0 to 3 year olds, doable from home.',y:'0–3 yrs'},
  {i:'party',t:'Brain Carnival',d:'A community event for Nagher Samaj where children learn by playing and experimenting.',y:'Community'}]}];
export const socials=[['instagram','Instagram','https://www.instagram.com/chaittali_shahh'],['facebook','Facebook','https://www.facebook.com/chaitalikothari'],['x','X','https://x.com/Chaittalishahh'],['threads','Threads','https://www.threads.com/@chaittali_shahh'],['pinterest','Pinterest','https://www.pinterest.com/chaitalishah25/'],['linkedin','LinkedIn','https://www.linkedin.com/in/chaitali-shah-b2602951/'],['youtube','YouTube','https://youtube.com/@chaitalikothari478']];
export const associations=[
 {name:'Memory Sports Federation of India',logo:'msfi'}, // logo from msf-india.org
 {name:'World Memory Championship',logo:null}, // TODO: add the official logo
 {name:'National Memory Championship',logo:null}, // TODO: add the official logo
 {name:'Right Brainy Tots®',logo:'rbt'},
 {name:'Brain Carnival',logo:'brainCarnival'},
 {name:'Sanatan Sanskar',logo:'sanatanSanskar'}];
export const covers=[['#d9ddcf','#626c54','#323a2b'],['#c8ccbe','#59654f','#2a3124'],['#b6beaf','#6b7560','#323a2b'],['#e6e9de','#838b74','#46503d'],['#c8ccbe','#46503d','#2a3124']];
export const nodeColors=['#323a2b','#3d4734','#46503d','#59654f','#626c54','#6b7560','#737d66'];
export const legalLinks=[['Privacy Policy','https://calendly.com/privacy'],['Terms','https://calendly.com/terms']]; // bookings are handled by Calendly

// Instagram "Pregnancy Series": 7 reels in series order (the first is the main video of the series).
// Covers are her own reel covers, saved in src/assets/series. Each card opens its reel on Instagram.
export const INSTAGRAM_REELS_URL='https://www.instagram.com/chaittali_shahh/reels/';
export const pregnancySeries=[
 {n:1,img:ps1,cover:'Brain development during pregnancy',t:'The Spark of Life: how your baby’s brain begins',d:'In week 5 the neural tube forms, the start of your baby’s brain and spinal cord.',url:'https://www.instagram.com/reels/DNQpUWXzpGg/',main:true},
 {n:2,img:ps2,cover:'Did you know your baby can hear and remember things in womb?',t:'Your baby is listening in the womb',d:'Hearing starts at week 8, and by week 24 your baby knows your voice.',url:'https://www.instagram.com/reels/DNTBw1CzCAz/'},
 {n:3,img:ps3,cover:'Pregnancy stress = stressed baby',t:'Mom’s stress is baby’s brain stress',d:'Calm your mind to give your baby a healthy start, with a free affirmations list.',url:'https://www.instagram.com/reels/DNWCrOSzuSO/'},
 {n:4,img:ps4,cover:'You might be unknowingly harming your baby',t:'5 pregnancy pitfalls to avoid',d:'Common mistakes that can affect your baby’s health, and what to do instead.',url:'https://www.instagram.com/reels/DNYnhsDz_w4/'},
 {n:5,img:ps5,cover:'Pregnancy sleep = baby’s brain fuel',t:'Rest, recharge, repeat',d:'Why sleep during pregnancy supports your baby’s brain development.',url:'https://www.instagram.com/reels/DNakTlUTz6Y/'},
 {n:6,img:ps6,cover:'Exercise: move your body and get a smarter and calmer baby!',t:'Exercise for a smarter, calmer baby',d:'How regular activity helps fetal brain development and lowers stress.',url:'https://www.instagram.com/reels/DNdy7MBiGih/'},
 {n:7,img:ps7,cover:'Mom’s emotions during pregnancy play an important role in brain development',t:'Mom’s emotions matter',d:'A calm, happy mom gives her baby’s brain a nurturing place to grow.',url:'https://www.instagram.com/reels/DNfv4iGTYf1/'}];
