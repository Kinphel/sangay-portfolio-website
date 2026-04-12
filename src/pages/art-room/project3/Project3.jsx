import ProjectPage from '../../../components/ui/ProjectPage'
const project = {
  name:'MealMonkey', tagline:'Food Delivery Mobile App', year:'2025', role:'UI/UX + Research + Dev', platform:'Mobile Application', accent:'#F97316', emoji:'🍔',
  description:'A mobile application making food ordering instant, intuitive and enjoyable — browse restaurants, explore menus, and get meals delivered with just a few taps.',
  problem:{
    headline:'Why MealMonkey Needed to Exist',
    context:'Traditional food ordering — phone calls and restaurant visits — was slow, error-prone, and completely disconnected from the way modern users live. There was a clear gap for a mobile-first, frictionless solution.',
    desc:'People wanting to order food faced a slow, frustrating experience — calling restaurants, holding on the line, not knowing what was available or when it would arrive.',
    bullets:['Phone ordering meant waiting, miscommunication, and wrong orders','No visibility into real-time menus, prices, or daily specials','Visiting restaurants physically was time-consuming for busy users','No live delivery tracking — customers had no idea when food would arrive','Scattered ordering methods meant no single reliable platform existed'],
  },
  solution:{
    desc:'MealMonkey brings the entire food ordering journey into one seamless mobile app — from browsing and ordering to real-time tracking — built for speed and simplicity.',
    bullets:['Browse nearby restaurants and explore full digital menus instantly','Filter by cuisine type — Sri Lankan, Italian, Offers, and more','One-tap ordering with a clear, organised cart and checkout flow','Live delivery tracking so users always know where their food is','Personalised greeting and tailored restaurant recommendations'],
  },
  contributions:[
    { icon:'🔍', number:'01', title:'User Research', desc:'Investigated how users currently order food, what pain points they face, and what features matter most in a delivery app.', detail:"I conducted user interviews and behaviour analysis to understand the full food ordering journey — from deciding what to eat to receiving delivery. These insights drove every feature and design decision.", bullets:['User interviews and behaviour analysis','Competitive audit of delivery apps','Persona creation and journey mapping','Feature priority matrix from findings'] },
    { icon:'🎨', number:'02', title:'UI/UX Design', desc:'Designed every screen of the app — from personalised home screen to live tracking — creating a warm, food-forward visual identity.', detail:"I designed the complete mobile UI system — creating a warm, food-forward visual identity with an orange palette that makes ordering feel enjoyable and appetising.", bullets:['Wireframes and app information architecture','High-fidelity mobile screens in Figma','Design system: orange palette, typography, icons','Home, menu, browse, tracking, cart screens','Micro-interactions and state design'] },
    { icon:'💻', number:'03', title:'Frontend Development', desc:'Translated every Figma screen into clean, working frontend code with responsiveness and performance as top priorities.', detail:"I built the complete app interface from the ground up — implementing every designed screen with clean code, focusing on performance, usability, and cross-device compatibility.", bullets:['Semantic component structure','Food browse and filtering UI','Order flow — cart, checkout, confirmation','Live tracking interface integration','Performance and cross-device testing'] },
  ],
  process:[
    { title:'Discover', desc:'Interviewed users about food ordering habits. Mapped where traditional methods failed.' },
    { title:'Define', desc:'Built personas, journeys, and a feature list grounded in real research findings.' },
    { title:'Design', desc:'Wireframes → hi-fi Figma screens → complete mobile design system.' },
    { title:'Develop', desc:'Built the full frontend codebase, tested across devices and screen sizes.' },
  ],
  screens:[
    { title:'Personalised Home Screen', desc:'"Good morning!" greeting, current location bar, offer categories, and Popular Restaurants section.', placeholder:'Place home screenshot here' },
    { title:'Side Menu Navigation', desc:'Drawer navigation with Food, Beverages, Desserts, Promotions — clean icon + label layout for fast category switching.', placeholder:'Place menu screenshot here' },
    { title:'Food Browse + Categories', desc:'Cuisine category grid — Offers, Sri Lankan, Italian, and more — with search bar at the top.', placeholder:'Place browse screenshot here' },
    { title:'Live Delivery Tracking', desc:'Real-time map tracking screen with delivery status, driver position and estimated arrival — solves the biggest pain point directly.', placeholder:'Place tracking screenshot here' },
  ],
  outcomes:[
    { value:'3×', label:'Faster ordering vs traditional phone call methods' },
    { value:'100%', label:'End-to-end ownership — research, design and code' },
    { value:'4+', label:'Complete screens designed, built and tested to production quality' },
  ],
  ctaText:'Want to build something deliciously good and',
  prevProject:{ name:'Unknown Bhutan', slug:'/projects/project2' },
  nextProject:null,
}
export default function Project3() { return <ProjectPage project={project} /> }
