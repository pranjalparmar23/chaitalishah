// Site content. Everything shown on the website lives here so it can be edited in one place.
// Facts come from Chaitali's approved brief; keep them in sync with the chatbot answers.

import bs1 from '../assets/brain/1.jpg'
import wmcImg from '../assets/achievements/world-memory-championship.jpg'
import msfiImg from '../assets/achievements/msfi-award.jpg'
import garbhImg from '../assets/achievements/garbh-sanskar.jpg'
import carnivalImg from '../assets/achievements/brain-carnival.jpg'
import rbtOffImg from '../assets/achievements/right-brainy-tots-offline.jpg'
import rbtOnImg from '../assets/achievements/right-brainy-tots-online.jpg'
import bs2 from '../assets/brain/2.jpg'
import bs3 from '../assets/brain/3.jpg'
import bs4 from '../assets/brain/4.jpg'
import bs5 from '../assets/brain/5.jpg'
import bs6 from '../assets/brain/6.jpg'
import bs7 from '../assets/brain/7.jpg'
import bs8 from '../assets/brain/8.jpg'
import zs1 from '../assets/zero9/1.jpg'
import zs2 from '../assets/zero9/2.jpg'
import zs3 from '../assets/zero9/3.jpg'
import zs4 from '../assets/zero9/4.jpg'
import zs5 from '../assets/zero9/5.jpg'
import zs6 from '../assets/zero9/6.jpg'
import zs7 from '../assets/zero9/7.jpg'
import zs8 from '../assets/zero9/8.jpg'
import zs9 from '../assets/zero9/9.jpg'
import zs10 from '../assets/zero9/10.jpg'
import zs11 from '../assets/zero9/11.jpg'
import zs12 from '../assets/zero9/12.jpg'
import zs13 from '../assets/zero9/13.jpg'
import zs14 from '../assets/zero9/14.jpg'
import ps1 from '../assets/series/1.jpg'
import ps2 from '../assets/series/2.jpg'
import ps3 from '../assets/series/3.jpg'
import ps4 from '../assets/series/4.jpg'
import ps5 from '../assets/series/5.jpg'
import ps6 from '../assets/series/6.jpg'
import ps7 from '../assets/series/7.jpg'

// Paid course for members. Chaitali will send the link; until it is set the "I’m a member" button shows as "coming soon".
export const MEMBER_URL=''
// Where the chatbot sends a visitor's email and a short summary of their chat (a form-service URL that
// forwards to Chaitali's inbox). FormSubmit needs a one-time activation: the first message makes it email
// CONTACT_EMAIL a confirmation link. Can be overridden at build time with VITE_LEAD_ENDPOINT.
// Empty = nothing is sent or stored anywhere; the chatbot then asks without promising a follow-up.
export const CONTACT_EMAIL='chaitalikothari200@gmail.com'
export const LEAD_ENDPOINT=import.meta.env.VITE_LEAD_ENDPOINT||`https://formsubmit.co/ajax/${CONTACT_EMAIL}`
export const BOOK_URL='https://calendly.com/chaitalikothari200/30min'; // every "free 30-min call" button points here
export const site={
 name:'Chaitali Shah',
 role:'Founder of Right Brainy Tots',
 lede:'A 7-pillar framework that turns 15 minutes a day into whole-child brain development, from the comfort of your home.',
 brand:'Right Brainy Tots®',bt:'Pathway to Holistic Brain Development',
 nav:[['Home','home'],['About','about'],['Series','series'],['Achievements','achievements'],['Reviews','reviews']],
 cta1:'Book a Free 30-min Clarity Call',cta2:'Watch the Series',
 stats:[['6+','Years in brain development'],['1,000+','Kids trained'],['30+','Video series on brain development']],
 vision:'Creating a revolution by generating mindful parents and educators who give a holistic brain development approach from the comfort of their home',
 cards:[
  {i:'heart',k:'What I believe',l:'Philosophy',t:'Every child is born with extraordinary potential',d:'Every child is born with extraordinary potential. All they need is the right opportunities, guidance and a strong foundation.'},
  {i:'sprout',k:"What I'm building",l:'Mission',t:'A community of mindful parents and teachers',d:'A home-first community for teachers and parents, powered by my 7-pillar framework: a simple 15-minute daily plan.'},
  {i:'users',k:'Who I help',l:'Purpose',t:'Parents ready to start, at any age',d:'New moms, expecting parents, educators, experts and coaches who are ready to help a child grow with holistic brain development.'},
  {i:'spark',k:'How I do it',l:'Method',t:'7 pillars. 15 minutes. Every day.',d:'A 7-day plan that covers every pillar and resets every 7 days, so nothing gets missed and home never turns into a classroom.'}],
 pillars:['Sensory Stimulation','Memory & Thinking','Language','Movement','Feelings & Social','Creative','Math']};
// Written reviews (text only) shown on the Home page. Only words that Chaitali supplied or that are quoted in her own posts.
export const parentReviews=[
 {n:'A Right Brainy Tots parent',w:'Written review',t:'Our experience with Right Brainy Tots has been truly wonderful. It has been lovely to see Bhrisha enjoy her classes and learn through fun and engaging activities. The teaching approach is creative, interactive and thoughtfully designed to make learning enjoyable for children.\n\nA special thanks to Chaitali Shah for her patience, dedication and wonderful way of teaching. We truly appreciate the effort she puts into every session.\n\nWe would definitely recommend Right Brainy Tots to other parents because it provides children with a fun and meaningful learning experience. Wishing Chaitali ma\u2019am and the entire team continued success! \u2764'},
 {n:'A Right Brainy Tots parent',w:'Beginner Level · from a video review',t:'We are delighted to enroll our child in your sessions! We look forward to Chapter 2 of Beginner Level.'}];

// Video reviews on the Reviews page. Parents speak in the reels themselves, so each card only says what the post's own
// caption says and opens the reel on Instagram (@rightbrainytots).
export const reviewReels=[
 {n:1,t:'Hear from parents, see the possibilities',d:'Parents share their experiences and the results they have seen from the Right Brain Classes: creativity, focus and confidence.',url:'https://www.instagram.com/reels/C-QDSfZy-_J/'},
 {n:2,t:'Feedback from our supportive parents',d:'Parents give their feedback on the classes, in a community where learning is fun and engaging.',url:'https://www.instagram.com/reels/C6lsHhiJBW7/'},
 {n:3,t:'A parent shares their experience',d:'A parent tells us about their experience with the Right Brainy Tots classes.',url:'https://www.instagram.com/reels/C1oORnmJHg-/'},
 {n:4,t:'A parent review',d:'A review straight from a Right Brainy Tots parent.',url:'https://www.instagram.com/reels/C3ARPTxpGBU/'},
 {n:5,t:'After one year of Right Brainy Tots',d:'Parents who have completed one year of the programme talk about the changes they see in their little ones.',url:'https://www.instagram.com/reels/DEUQnspSHAP/'},
 {n:6,t:'What parents say about Right Brainy Tots',d:'Confidence, focus and curiosity: parents describe better attention spans and happier learning moments.',url:'https://www.instagram.com/reels/DTZsZe9gmn7/'},
 {n:7,t:'From doubt to complete trust',d:'The journey of parents who saw the change in their child’s confidence, focus and learning for themselves.',url:'https://www.instagram.com/reels/DXY7K3GCFsN/'},
 {n:8,t:'Memory, focus, confidence and a love for learning',d:'Parents share the changes they have noticed in their child’s memory, focus, confidence and love for learning.',url:'https://www.instagram.com/reels/Dbpma9Pifnl/'}];
export const values=[
 {i:'repeat',t:'Consistency over intensity',d:'Small daily habits, like one set of flashcards and one new activity, beat big occasional efforts.'},
 {i:'leaf',t:'Structure without pressure',d:'A clear plan for parents, never a classroom at home and never a pile of facts for a child.'},
 {i:'heart',t:'Giving back',d:'I grew up in Nagher Samaj. The Brain Carnival is my small way of returning the love and values I received.'}];
export const achievementGroups=[
 {g:'On the world stage',items:[
  {i:'trophy',t:'Official Arbiter, National Memory Championship (2024–2026)',d:'Served as an official arbiter at the national championship.',y:'2024–26'}]},
 {g:'What I have built',items:[
  {i:'sprout',t:'Founder, Right Brainy Tots®',d:'Started four years ago as a brand for holistic brain development: Pathway to Holistic Brain Development.',y:'4 yrs'},
  {i:'users',t:'1,000+ children trained',d:'Through offline and online learning, in a structured and playful way.',y:'1,000+'},
  {i:'clock',t:'6+ years in brain development',d:'A long road from a confused new mom to a confident brain coach.',y:'6+ yrs'}]},
 {g:'Training and giving back',items:[
  {i:'book',t:'MBA in Human Resources',d:'Chose passion over a conventional corporate career to nurture the next generation.',y:'MBA'},
  {i:'spark',t:'Certified Phonics Trainer and Memory Trainer',d:'Memory, phonics and early learning, taught with a structured system.',y:'Certified'}]}];
// Achievements with photos (src/assets/achievements), in the order she asked for. `wide` makes a full-width feature.
export const achievementFeatures=[
 {id:'wmc',img:wmcImg,ratio:'3 / 4',kick:'On the world stage',t:'Official Arbiter, World Memory Championship (2023–2025)',d:'Served as an official arbiter at the world-level championship. Pictured on stage at the 2025 edition, 7 to 9 November 2025.',y:'2023–25',cap:'World Memory Championship 2025'},
 {id:'msfi',img:msfiImg,ratio:'9 / 10',kick:'National recognition',t:'Executive Member, Memory Sports Federation of India',d:'Listed among the Executive Members of the national memory sports body. Pictured with a Certificate of Recognition and an Excellence Award from the World Memory Championship 2025.',y:'Executive Member',cap:'Certificate and Excellence Award',link:['See my profile on msf-india.org','https://www.msf-india.org/team-3']},
 {id:'garbh',img:garbhImg,ratio:'1600 / 1131',kick:'Certified',t:'Certified Garbha Sanskar Trainer',d:'Educational programs for parents of 0 to 3 year olds, doable from home. Completed a 10-day Garbhsanskar Trainer Workshop organised by Vedicvibe LLP.',y:'0–3 yrs',cap:'Certificate of Completion'},
 {id:'carnival',img:carnivalImg,ratio:'3 / 2',wide:true,kick:'My biggest offline event',t:'Brain Carnival',d:'A community event for Nagher Samaj, presented by Team Nagher with Right Brainy Tots, where children learn by playing and experimenting.',y:'Community',cap:'Brain Carnival · Nagher Utsav'},
 {id:'rbt-off',img:rbtOffImg,ratio:'5 / 4',kick:'Right Brainy Tots®',t:'Offline classes',d:'Hands-on brain development classes held in person. Between 350 and 400 children have been trained offline.',y:'350–400',cap:'Right Brainy Tots®, offline'},
 {id:'rbt-on',img:rbtOnImg,ratio:'905 / 425',kick:'Right Brainy Tots®',t:'Online classes',d:'Live online sessions that reach families wherever they are. More than 1,000 children have been trained online.',y:'1,000+',cap:'Right Brainy Tots®, online'}];
export const socials=[['instagram','Instagram','https://www.instagram.com/chaittali_shahh'],['facebook','Facebook','https://www.facebook.com/chaitalikothari'],['x','X','https://x.com/Chaittalishahh'],['threads','Threads','https://www.threads.com/@chaittali_shahh'],['pinterest','Pinterest','https://www.pinterest.com/chaitalishah25/'],['linkedin','LinkedIn','https://www.linkedin.com/in/chaitali-shah-b2602951/'],['youtube','YouTube','https://youtube.com/@chaitalikothari478'],['email','Email','mailto:'+CONTACT_EMAIL]];
export const associations=[
 {name:'Memory Sports Federation of India',logo:'msfi'}, // logo from msf-india.org
 {name:'World Memory Championship',logo:'worldMemory',big:true},
 {name:'National Memory Championship',logo:'nationalMemory',big:true}, // 2026 year cropped out of the logo
 {name:'Right Brainy Tots®',logo:'rbt'},
 {name:'Brain Carnival',logo:'brainCarnival'},
 {name:'Sanatan Sanskar',logo:'sanatanSanskar'}];
export const covers=[['#d9ddcf','#626c54','#323a2b'],['#c8ccbe','#59654f','#2a3124'],['#b6beaf','#6b7560','#323a2b'],['#e6e9de','#838b74','#46503d'],['#c8ccbe','#46503d','#2a3124']];
export const nodeColors=['#323a2b','#3d4734','#46503d','#59654f','#626c54','#6b7560','#737d66'];
export const legalLinks=[['Privacy Policy','https://calendly.com/privacy'],['Terms','https://calendly.com/terms']]; // bookings are handled by Calendly

// Instagram "Pregnancy Series": 7 videos in series order (the first is the main video of the series).
// Covers are her own reel covers, saved in src/assets/series. Each card opens its reel on Instagram.
export const INSTAGRAM_REELS_URL='https://www.instagram.com/chaittali_shahh/reels/';
export const pregnancySeries=[
 {n:1,img:ps1,cover:'Brain development during pregnancy',t:'How your baby’s brain begins',d:'In week 5 the neural tube forms. It becomes your baby’s brain and spinal cord.',url:'https://www.instagram.com/reels/DNQpUWXzpGg/'},
 {n:2,img:ps2,cover:'Did you know your baby can hear and remember things in womb?',t:'Your baby can hear you',d:'Hearing starts at week 8. By week 24 your baby knows your voice.',url:'https://www.instagram.com/reels/DNTBw1CzCAz/'},
 {n:3,img:ps3,cover:'Pregnancy stress = stressed baby',t:'Your stress reaches your baby',d:'Calming your mind protects your baby’s developing brain.',url:'https://www.instagram.com/reels/DNWCrOSzuSO/'},
 {n:4,img:ps4,cover:'You might be unknowingly harming your baby',t:'5 pregnancy mistakes to avoid',d:'Smoking, caffeine, junk food, toxic cleaners and stress, and what to do instead.',url:'https://www.instagram.com/reels/DNYnhsDz_w4/'},
 {n:5,img:ps5,cover:'Pregnancy sleep = baby’s brain fuel',t:'Sleep fuels your baby’s brain',d:'Good rest supports your baby’s brain development.',url:'https://www.instagram.com/reels/DNakTlUTz6Y/'},
 {n:6,img:ps6,cover:'Exercise: move your body and get a smarter and calmer baby!',t:'Move for a calmer baby',d:'Regular activity supports fetal brain development and lowers stress.',url:'https://www.instagram.com/reels/DNdy7MBiGih/'},
 {n:7,img:ps7,cover:'Mom’s emotions during pregnancy play an important role in brain development',t:'Your emotions shape your baby’s brain',d:'A calm, happy mom gives her baby a nurturing start.',url:'https://www.instagram.com/reels/DNfv4iGTYf1/'}];

// Instagram "Brain Development Series": 8 videos in order (the first is the intro). Titles and descriptions
// summarise each video's own caption.
export const brainSeries=[
 {n:1,part:'Intro',img:bs1,cover:'2 hemispheres of the human brain',t:'The two hemispheres of the brain',d:'Balancing the logical left brain with the creative right brain unlocks a whole new level of your child’s abilities.',url:'https://www.instagram.com/reels/DE6ZMnESnnC/'},
 {n:2,part:'Video 2',img:bs2,cover:'Science behind right brain development',t:'Babies are born geniuses',d:'A baby is born with over 100 billion neurons. Right Brain Education gives them the stimulation to keep learning and growing.',url:'https://www.instagram.com/reels/DFC1ER_CFBO/'},
 {n:3,part:'Video 3',img:bs3,cover:'Impact of physical activity on brain development',t:'Get moving, grow smarter',d:'Physical activity boosts memory, focus and thinking skills, and builds confidence and teamwork.',url:'https://www.instagram.com/reels/DFIAMPoyCLX/'},
 {n:4,part:'Video 4',img:bs4,cover:'Impact of a parent’s voice on brain development',t:'How talking to your baby shapes their brain',d:'Your voice, your words and your interactions lay the foundation for your baby’s thinking, social and emotional growth.',url:'https://www.instagram.com/reels/DFQME72So-g/'},
 {n:5,part:'Video 5',img:bs5,cover:'Brain Gym for your child',t:'Brain Gym: 5 fun exercises',d:'Simple activities that improve focus, memory, hand-eye coordination and confidence, to try with your little one.',url:'https://www.instagram.com/reels/DFZFxD1Snl-/'},
 {n:6,part:'Video 6',img:bs6,cover:'Music and brain development',t:'Can music make your child smarter?',d:'The right kind of music supports focus, relaxation and learning, and fuels brain development.',url:'https://www.instagram.com/reels/DGDx68hCACp/'},
 {n:7,part:'Video 7',img:bs7,cover:'Messy play and sensory stimulation',t:'Messy play builds brain connections',d:'Squishing, splashing and exploring textures, colours and sounds strengthens memory and builds important brain connections.',url:'https://www.instagram.com/reels/DGXWHxvCcl0/'},
 {n:8,part:'Video 8',img:bs8,cover:'3 ways to improve your child’s brain development',t:'3 simple ways to boost brain development',d:'Three powerful ideas you can start today, from challenging games to doing everyday things differently.',url:'https://www.instagram.com/reels/DGqBwziiE-E/'}];

// Instagram "0-9 Months Video Series": 14 unique videos in the order Chaitali sent them (0-3 months, then 6-9 months).
// Covers are the videos' own cover images, trimmed of the black bars Instagram adds around them.
export const zeroNineSeries=[
 {n:1,part:'0-3 months',img:zs1,cover:'Your baby’s brain grows faster in first 1000 days',t:'The first 1000 days',d:'The first 1000 days are a crucial window for your baby’s brain, growth and future.',url:'https://www.instagram.com/reels/DNi6bQOzP6L/'},
 {n:2,part:'0-3 months',img:zs2,cover:'3 simplest ways to boost baby’s brain instantly',t:'Skin-to-skin magic',d:'What skin-to-skin contact does for your newborn’s heartbeat, immunity, bonding and brain.',url:'https://www.instagram.com/reels/DNljB_fT4JX/'},
 {n:3,part:'0-3 months',img:zs3,cover:'3 sounds your baby loves to hear',t:'3 sounds your newborn loves',d:'Your heartbeat, lullabies and your voice bring peace and comfort to your baby.',url:'https://www.instagram.com/reels/DNoGTspT19Y/'},
 {n:4,part:'0-3 months',img:zs4,cover:'Did you know your baby needs calm environment for brain development?',t:'A calm space for your baby’s brain',d:'Soft colours, soothing sounds and a steady routine help healthy neural connections.',url:'https://www.instagram.com/reels/DNqpgZ3T0U_/'},
 {n:5,part:'0-3 months',img:zs5,cover:'Activities for visual stimulation for 0-3 months baby',t:'Visual stimulation from day 1',d:'High-contrast patterns, colours and faces stimulate your newborn’s vision and brain.',url:'https://www.instagram.com/reels/DNsg6ca5qoX/'},
 {n:6,part:'0-3 months',img:zs6,cover:'Tummy time is more than just an exercise',t:'Tummy time is more than exercise',d:'It builds balance, coordination, early reading skills and brain wiring.',url:'https://www.instagram.com/reels/DNvuCgK5om0/'},
 {n:7,part:'0-3 months',img:zs7,cover:'Eye gazing ritual with baby helps to boost child’s social brain',t:'The eye gazing ritual',d:'A simple moment of eye contact strengthens bonds and supports your baby’s thinking.',url:'https://www.instagram.com/reels/DNxRGvrZofh/'},
 {n:8,part:'6-9 months',img:zs8,cover:'Boost your language skills by responding to their babbles',t:'Talk, babble, repeat',d:'Responding to your baby’s babbles builds language, communication and brain growth.',url:'https://www.instagram.com/reels/DOGvY3gk_LU/'},
 {n:9,part:'6-9 months',img:zs9,cover:'Toy recommendations for 6-9 months for brain development',t:'Best toys for 6-9 months',d:'Safe, simple toys that build motor skills, hand-eye coordination and sensory development.',url:'https://www.instagram.com/reels/DOJT_p1E_Oh/'},
 {n:10,part:'6-9 months',img:zs10,cover:'Did you know shadow play helps in brain development?',t:'Shadow play for the brain',d:'A simple game that builds thinking skills, creativity and problem-solving.',url:'https://www.instagram.com/reels/DOLvb8VkwxT/'},
 {n:11,part:'6-9 months',img:zs11,cover:'Did you know cause and effect toys helps in brain development?',t:'Cause and effect toys',d:'Toys that teach babies their actions have results, and boost problem-solving.',url:'https://www.instagram.com/reels/DOOXVDMjHEJ/'},
 {n:12,part:'6-9 months',img:zs12,cover:'Replace passive play with sensory play and see the magic',t:'Replace passive play with sensory play',d:'Ten minutes a day of interactive sensory play boosts imagination, focus and creativity.',url:'https://www.instagram.com/reels/DORbacIDNE0/'},
 {n:13,part:'6-9 months',img:zs13,cover:'Don’t wait for your baby to start speaking, introduce right brain method early!',t:'Don’t wait for your baby to speak',d:'At 6-9 months the brain absorbs like a sponge, even without words.',url:'https://www.instagram.com/reels/DOTrjW4k6q3/'},
 {n:14,part:'6-9 months',img:zs14,cover:'Use flashcards to start your child’s right brain development journey',t:'Flashcards for focus and memory',d:'Two minutes a day of right-brain flashcards builds focus, recognition and memory.',url:'https://www.instagram.com/reels/DOWmI38kwOw/'}]
