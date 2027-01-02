// Site content. Everything shown on the website lives here so it can be edited in one place.
// Facts come from Chaittali's approved brief; keep them in sync with the chatbot answers.

import bs1 from '../assets/brain/1.jpg'
import wmcImg from '../assets/achievements/world-memory-championship.jpg'
import msfiImg from '../assets/achievements/msfi-certificate.jpg'
import garbhImg from '../assets/achievements/garbh-sanskar.jpg'
import phonicsImg from '../assets/achievements/phonics-certificate.jpg'
import nmcImg from '../assets/achievements/national-memory-championship.jpg'
import carnivalImg from '../assets/achievements/brain-carnival.jpg'
import rbtOffImg from '../assets/achievements/right-brainy-tots-offline.jpg'
import rbtOnImg from '../assets/achievements/right-brainy-tots-online.jpg'
import domsImg from '../assets/achievements/doms-world-art-day.jpg'
import heroBooksImg from '../assets/achievements/make-me-hero-books.jpg'
import kukdukooImg from '../assets/achievements/kukdukoo-fest.jpg'
import marshmallowImg from '../assets/achievements/marshmallow-kids-at-play.jpg'
import godrejImg from '../assets/achievements/godrej-laffaire.jpg'
import troovyImg from '../assets/achievements/troovy-foods.jpg'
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

// Conscious Creation Hub (pregnancy and the first 1,000 days): live, paid course; checkout on TagMango.
export const HUB_URL='https://tagmango.com/web/checkout/69e380752d052ab848e9e930'
export const HUB_PRICE='₹999'
export const HUB_TERMS='One-time payment, 9 months of access from the date of payment'
export const CONTACT_EMAIL='chaitalishah200@gmail.com'
export const WHATSAPP_URL='https://wa.me/917977943995'
export const WHATSAPP_NUMBER='+91 79779 43995'
// The contact form on the Reviews page and the chatbot both send enquiries through Web3Forms, which emails them to
// Chaittali's inbox (the address the access key was created with: chaitalishah200@gmail.com) and keeps a copy in its
// dashboard. WEB3FORMS_KEY is Chaittali's free access key from web3forms.com. It is public by design (the service
// documents that it may sit in page code), so it is safe to keep here. It can be overridden at build time with
// VITE_WEB3FORMS_KEY. If the key is empty, nothing is sent anywhere: the form then shows that it could not send, and the chatbot
// asks its questions without promising a follow-up.
export const WEB3FORMS_KEY=import.meta.env.VITE_WEB3FORMS_KEY||'1158502d-ff2a-447b-b33a-eac39bfe184e'
export const CONTACT_FORM_ENDPOINT=WEB3FORMS_KEY?'https://api.web3forms.com/submit':''
export const LEAD_ENDPOINT=CONTACT_FORM_ENDPOINT
export const FORM_ACCESS={access_key:WEB3FORMS_KEY} // spread into every message sent to that endpoint
export const BOOK_URL='https://calendly.com/chaitalikothari200/30min'; // every "free 30-min call" button points here
export const site={
 name:'Chaittali Shahh',
 role:'Founder of Right Brainy Tots',
 lede:'A 7-pillar framework that turns 15 minutes a day into whole-child brain development, from the comfort of your home.',
 brand:'Right Brainy Tots®',bt:'Pathway to Holistic Brain Development',
 nav:[['Home','home'],['About','about'],['Series','series'],['Achievements','achievements'],['Reviews','reviews'],['Blog','blog']],
 cta1:'Book a Free 30-min Clarity Call',cta2:'Watch the Series',
 stats:[['6+','Years in brain development'],['1,000+','Kids trained'],['30+','Video series on brain development']],
 vision:'Creating a revolution by generating mindful parents and educators who give a holistic brain development approach from the comfort of their home',
 cards:[
  {i:'heart',k:'What I believe',l:'Philosophy',t:'Every child is born with extraordinary potential',d:'Every child is born with extraordinary potential. All they need is the right opportunities, guidance and a strong foundation.'},
  {i:'sprout',k:"What I'm building",l:'Mission',t:'A community of mindful parents and teachers',d:'A home-first community for teachers and parents, powered by my 7-pillar framework: a simple 15-minute daily plan.'},
  {i:'users',k:'Who I help',l:'Purpose',t:'Parents ready to start, at any age',d:'New moms, expecting parents, educators, experts and coaches who are ready to help a child grow with holistic brain development.'},
  {i:'spark',k:'How I do it',l:'Method',t:'7 pillars. 15 minutes. Every day.',d:'A 7-day plan that covers every pillar and resets every 7 days, so nothing gets missed and home never turns into a classroom.'}],
 pillarNotes:['Colours, shapes, patterns and pictures, flashcards and sensory play that teach little eyes to look, follow and notice.','Attention, recall and linking ideas together through matching, sorting and simple thinking games.','Listening, new words, rhymes, songs and stories that lay the groundwork for speaking and reading.','Gross and fine motor play, balance, rhythm and hand-eye coordination, with brain-gym-inspired movement.','Naming feelings, empathy, confidence and turn-taking, so children connect with others and learn to calm themselves.','Imagination, art and craft, music, dance and pretend play that bring out original ideas.','Quantity recognition with dot cards, number sense, patterns and shapes, made playful.'],
 pillars:['Sensory Stimulation','Memory & Thinking','Language','Movement','Feelings & Social','Creative','Math']};
// Parent reviews, text only. Review 1 is written; the others are written up from the parents' own words in the review
// videos (transcribed and lightly tidied; each is credited to the child's parent by the child's name where the parent says it). Home shows three; the Reviews page shows the rest.
export const parentReviews=[
 {n:"Parent",t:"Our experience with Right Brainy Tots has been truly wonderful. It has been lovely to see my daughter enjoy her classes and learn through fun and engaging activities. The teaching approach is creative, interactive and thoughtfully designed to make learning enjoyable for children.\n\nA special thanks to Chaittali Shahh for her patience, dedication and wonderful way of teaching. We truly appreciate the effort she puts into every session.\n\nWe would definitely recommend Right Brainy Tots to other parents because it provides children with a fun and meaningful learning experience. Wishing Chaittali ma’am and the entire team continued success! ❤"},
 {n:"Parent of a Level 1 student",t:"My daughter took the Right Brainy Tots classes with Chaittali ma’am. She just completed Level 1 last week and I am very, very happy with the results. I have seen increased curiosity in my child. She is very eager to learn new things, and most importantly she looks forward to these classes. Every morning she asks me whether she has the activity class or not.\n\nI am looking forward to Level 2. This is a class that I believe every parent should invest in, because it is for the welfare of their child. Thank you so much, ma’am."},
 {n:"Mom",t:"Initially his learning was very unstructured and his attention span was very limited. It was very difficult to keep him sitting in one place to do any kind of activity. With Right Brainy Tots and Chaittali ma’am’s guidance, his activities became more structured, his memory improved and he has become very curious.\n\nI would definitely recommend Right Brainy Tots because it also supports parents in creating a natural learning environment at home. For him, activities are now fun. They are not a task any more. I am very happy, and thank you so much, Chaittali ma’am, for guiding and supporting us."}];
export const moreReviews=[
 {n:"Mom",t:"He has not even completed Level 1 yet, but he really, really enjoys your class. In the beginning he used to cry a lot about going anywhere, even to class, but now he enjoys going. Whenever I ask him who his favourite teacher is, he says Chaittali ma’am. When I ask why, he says, “because she gives a lot of activities.”\n\nApart from his enjoyment, we have also seen an improvement in his logical thinking, which I notice when he does worksheets at home. His concentration has improved, he understands instructions better and his focus is a little better than before. I really appreciate all the effort you put in, and I look forward to the next level and to seeing more improvement."},
 {n:"Parent of a Level 1 student",t:"Chaittali, you are doing a great job. He loves attending the Right Brainy Tots class a lot! He has learnt so many new concepts."},
 {n:"Parent, one year with Right Brainy Tots",t:"My child has been going to these classes for almost a year now and my experience has truly been amazing. Chaittali is so good with the kids. The way she explains the concepts and settles the child is truly amazing. She also gives so much personalised attention to each and every child.\n\nParents are updated on a timely basis about what the child has learned in class, and the photos and videos help us stay connected with our child’s progress. I would highly recommend Right Brainy Tots to anybody looking for quality right brain education classes. You will not regret it."},
 {n:"Parent, Beginner Level",t:"I have seen my daughter go through a lot of change because of the little brain activities you do. I know your patience and perseverance have brought these gifts, to learn different things in a very interactive and individual way.\n\nRecently, with the flag exercises you have done, the moment I come back from the office I see her pulling me along to learn the flags. It brings immense joy to see my child so involved in the activities taught in class. I am delighted with your effort and I look forward to the next chapter. Thank you."},
 {n:"Mom",t:"My son has been attending the Right Brainy Tots sessions conducted by Chaittali ma’am for more than a year now. He has completed three levels so far and my experience has been exceptional. I have seen improvement in his concentration while doing the activities, and in his eagerness to learn and try different things.\n\nI was initially hesitant to enroll him when he was just two years old. Chaittali ma’am made me understand that the earlier the better, since his skill sets will develop much earlier than his peers. From that day onwards there has been no looking back. I personally love the activities and the worksheets she has designed. They are very creative, engaging and well thought out."},
 {n:"Parent, three levels in seven months",t:"We enrolled her when she was just two years old and I was a bit unsure how it would work out. The major thing I can see is that her brain has become more active and more curious, and learning has become easier. It is not just about bookish knowledge. Here the children learn through drawing, through various activities and through Trataka yoga, which is very good for concentration.\n\nShe is a shy child, so you also involve group sessions where kids learn through fun activities and get comfortable with other children."},
 {n:"Mom of two",t:"I just had to share with you the incredible impact Right Brain training has had on their imagination and creativity! It has taken their thinking to a whole new level, beyond anything they have learned or seen before. Witnessing their creative expressions has been truly amazing and heartwarming. Thank you so much!"},
 {n:"Mom of two",t:"Chaittali ma’am, it was a great experience for my children with you. They are always excited to go to your class because you always introduce new things to them. Your innovative teaching methods spark creativity and curiosity among your students, and you make things easy to understand.\n\nThey are doing brilliantly and they know everything you have taught them. Thank you so much, we appreciate you."},
 {n:"Parent, eight months with Right Brainy Tots",t:"He is quite a hyperactive child and I wanted him to settle in one place and learn new things. He loved to learn, but there was no way to channel that love. His communication was not so good, and the major thing was concentration. Now he is more confident, he concentrates on things very well, and his communication is getting better day by day.\n\nHe is a curious child and I really wanted him to have the right direction. That is why I chose you. It has been almost eight months and you really work hard on them. Whenever he comes back from class he tells me what he did, and within a week I see the progress. I will definitely recommend the classes to everyone."}];
export const values=[
 {i:'repeat',t:'Consistency over intensity',d:'Small daily habits, like one set of flashcards and one new activity, beat big occasional efforts.'},
 {i:'leaf',t:'Structure without pressure',d:'A clear plan for parents, never a classroom at home and never a pile of facts for a child.'},
 {i:'heart',t:'Giving back',d:'I grew up in Nagher Samaj. The Brain Carnival is my small way of returning the love and values I received.'}];
// Every achievement now has its own photo card (achievementFeatures), so there is no separate text list.
export const achievementGroups=[]
// Achievements with photos (src/assets/achievements), in the order she asked for. `wide` makes a full-width feature.
export const achievementFeatures=[
 {id:'carnival',img:carnivalImg,ratio:'3 / 2',wide:true,kick:'My biggest offline event',t:'Brain Carnival',d:'A community event for Nagher Samaj, presented by Team Nagher with Right Brainy Tots, where children learn by playing and experimenting.',y:'Community',cap:'Brain Carnival · Nagher Utsav'},
 {id:'wmc',img:wmcImg,ratio:'3 / 4',kick:'On the world stage',t:'Official Arbiter, World Memory Championship (2023–2025)',d:'Served as an official arbiter at the world-level championship. Pictured on stage at the 2025 edition, 7 to 9 November 2025.',y:'2023–25',cap:'World Memory Championship 2025'},
 {id:'nmc',img:nmcImg,ratio:'9 / 14',kick:'On the national stage',t:'Official Arbiter, National Memory Championship (2024–2026)',d:'Served as an official arbiter at the national championship. Pictured at the Indian National Memory Championship 2026, 28 and 29 November 2026.',y:'2024–26',cap:'Indian National Memory Championship 2026'},
 {id:'msfi',img:msfiImg,ratio:'1074 / 834',kick:'National recognition',t:'Executive Member, Memory Sports Federation of India',d:'Appointed an Executive Member of the national memory sports body, in recognition of commitment to excellence, leadership skills and dedication to its mission. Certificate of Appointment dated 26 November 2023, Navi Mumbai.',y:'Executive Member',cap:'Certificate of Appointment, MSFI',link:['See my profile on msf-india.org','https://www.msf-india.org/team-3']},
 {id:'garbh',img:garbhImg,ratio:'1600 / 1131',kick:'Certified',t:'Certified Garbha Sanskar Trainer',d:'Educational programs for parents of 0 to 3 year olds, doable from home. Completed a 10-day Garbhsanskar Trainer Workshop organised by Vedicvibe LLP.',y:'0–3 yrs',cap:'Certificate of Completion'},
 {id:'phonics',img:phonicsImg,ratio:'860 / 613',kick:'Certified',t:'Phonics Training Program, ClassMonitor',d:'Successfully completed ClassMonitor’s Phonics Training Program, a Certificate of Completion awarded in February 2024.',y:'Feb 2024',cap:'Certificate of Completion'},
 {id:'rbt-off',img:rbtOffImg,ratio:'5 / 4',kick:'Right Brainy Tots®',t:'Offline classes',d:'Hands-on brain development classes held in person. 350 to 400 of our 1,000+ children were trained offline.',y:'350–400 of 1,000+',cap:'Right Brainy Tots®, offline'},
 {id:'rbt-on',img:rbtOnImg,ratio:'905 / 425',kick:'Right Brainy Tots®',t:'Online classes',d:'Live online sessions that reach families wherever they are. The rest of our 1,000+ children were trained online.',y:'The rest of 1,000+',cap:'Right Brainy Tots®, online'},
 {id:'mba',art:'mba',ratio:'4 / 3',kick:'Education',t:'MBA in Human Resources',d:'Completed in 2015. Chose passion over a conventional corporate career to nurture the next generation.',y:'2015',cap:'MBA in Human Resources'}];
// Brands she has collaborated with. The picture is the cover of her own reel; the cards are not links, like the other achievements.
export const brandCollabs=[
 {id:'doms',img:domsImg,kick:'Invited speaker',name:'DOMS',d:'Invited as a speaker for DOMS’ World Art Day celebration, a workshop at their Art Studio.',cap:'World Art Day with DOMS',reel:'https://www.instagram.com/reel/DXJoPvZDIMj/'},
 {id:'makemehero',img:heroBooksImg,kick:'Brand collaboration',name:'Make Me Hero Books',d:'A birthday gift idea: a personalised storybook that makes the child the hero of 14 professions.',cap:'The perfect birthday gift',reel:'https://www.instagram.com/reel/De_YzeUzUzy/'},
 {id:'kukdukoo',img:kukdukooImg,pos:'center top',nocap:true,kick:'Brand collaboration',name:'Kukdukoo Fest',d:'A day of play, shows, games and superhero moments at Kukdukoo Fest in Mumbai.',cap:'Kukdukoo Fest, Mumbai',reel:'https://www.instagram.com/reel/DeCrcnEzqeG/'},
 {id:'marshmallow',img:marshmallowImg,pos:'38% center',nocap:true,kick:'Brand collaboration',name:'Marshmallow Kids at Play',d:'A playdate at Marshmallow, a new play area in Chembur, with Central Mumbai Divas.',cap:'Marshmallow Kids at Play, Chembur',reel:'https://www.instagram.com/reel/C_GHIzXPsm9/'},
 {id:'godrej',img:godrejImg,pos:'center 35%',kick:'Event invite',name:'Godrej L’Affaire 2024',d:'Invited by Woodpecker Media to an evening of brands and creators in Mumbai.',cap:'Godrej L’Affaire 2024',reel:'https://www.instagram.com/reel/C5Yp3Euxfoe/'},
 {id:'troovy',img:troovyImg,pos:'center 30%',kick:'Brand collaboration',name:'Troovy Foods',d:'A kids’ tiffin made with Troovy’s natural, preservative-free and sugar-free sauces.',cap:'Troovy tiffin time',reel:'https://www.instagram.com/reel/DDMPIX3yl5y/'}]
export const socials=[['instagram','Instagram','https://www.instagram.com/chaittali_shahh'],['facebook','Facebook','https://www.facebook.com/chaitalikothari'],['x','X','https://x.com/Chaittalishahh'],['threads','Threads','https://www.threads.com/@chaittali_shahh'],['pinterest','Pinterest','https://www.pinterest.com/chaitalishah25/'],['linkedin','LinkedIn','https://www.linkedin.com/in/chaitali-shah-b2602951/'],['youtube','YouTube','https://youtube.com/@chaitalikothari478'],['email','Email','mailto:'+CONTACT_EMAIL]];
export const associations=[
 {name:'Memory Sports Federation of India',logo:'msfi'}, // logo from msf-india.org
 {name:'World Memory Championship',logo:'worldMemory',big:true},
 {name:'National Memory Championship',logo:'nationalMemory',big:true}, // 2026 year cropped out of the logo
 {name:'Right Brainy Tots®',logo:'rbt'},
 {name:'Brain Carnival',logo:'brainCarnival'},
 {name:'Sanatan Sanskar',logo:'sanatanSanskar'},
 {name:'Conscious Creation Hub',logo:'hub',big:true}];
export const nodeColors=['var(--n1)','var(--n2)','var(--n3)','var(--n4)','var(--n5)','var(--n6)','var(--n7)'];
export const legalLinks=[['Privacy Policy','/privacy'],['Terms of Use','/terms']]; // the site's own pages // bookings are handled by Calendly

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

// Instagram "0-9 Months Video Series": 14 unique videos in the order Chaittali sent them (0-3 months, then 6-9 months).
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
