import ProjectPage from '../../../components/ui/ProjectPage'
const project = {
  name:'InNeed', tagline:'Flexible Work Platform', year:'2024', role:'UI Designer + Frontend Dev', platform:'Web Application', accent:'#3B6EF8', emoji:'💼',
  description:"A web application connecting freelancers, students, and part-time workers with employers who need flexible, short-term help — built to solve a real gap in Bhutan's gig economy.",
  problem:{
    headline:'Why InNeed Had to Exist',
    context:"There was no structured, digital bridge between workers seeking flexibility and employers needing short-term help. The existing process was broken, slow, and unreliable.",
    desc:"Students, freelancers, and part-time workers across Bhutan lacked a reliable way to discover and apply for short-term, flexible opportunities that matched their schedules and skills.",
    bullets:['Relying on word-of-mouth meant missing opportunities entirely','Social media posts were scattered, unverified, and time-consuming','Small businesses had no efficient way to post short-term roles','No filtering by location, skills, or schedule availability','No direct communication channel between employers and workers'],
  },
  solution:{
    desc:"InNeed is an online marketplace that centralises flexible job listings in one place, enabling workers to search by location and skill, and employers to post opportunities instantly.",
    bullets:['Location-based job search with live filtering (e.g. Punakha, Paro)','Employer dashboard to post, manage, and track listings','Direct in-platform messaging between parties','Worker profiles that surface skills and availability','Analytics dashboard showing application trends and activity'],
  },
  contributions:[
    { icon:'🔍', number:'01', title:'User Research', desc:'Conducted interviews and surveys with students and small business owners in Thimphu and Punakha.', detail:"I interviewed workers and employers across two cities to deeply understand hiring pain points and worker expectations. This research formed the foundation for every design decision in the product.", bullets:['User interviews (workers + employers)','Competitive landscape analysis','Persona creation & journey mapping','Feature priority matrix from findings'] },
    { icon:'🎨', number:'02', title:'UI/UX Design', desc:'Designed the full product interface from low-fidelity wireframes to polished high-fidelity screens.', detail:"I designed every screen of the platform — from job listing cards to the employer dashboard — creating a cohesive visual system grounded in Bhutan's context and user needs.", bullets:['Wireframes & information architecture','High-fidelity UI in Figma','Design system: tokens, components, states','Responsive layouts for all screen sizes','Employer dashboard & analytics screens'] },
    { icon:'💻', number:'03', title:'Frontend Development', desc:"Translated every design into working, production-ready frontend code — building the job listing, search, dashboard, and contact flows.", detail:"I built the entire frontend from scratch — implementing the job listing, search, dashboard, and contact flows with clean, maintainable React code.", bullets:['Semantic HTML & modular CSS','Location-based search & filtering UI','Employer dashboard with data charts','Contact & messaging interface','Cross-browser & mobile responsiveness'] },
  ],
  process:[
    { title:'Discover', desc:'Interviewed workers and employers. Mapped pain points to define the core problem worth solving.' },
    { title:'Define', desc:'Created user personas, mapped journeys, and prioritised features based on research insights.' },
    { title:'Design', desc:'Built wireframes and progressed to full hi-fi screens, iterating with feedback at each stage.' },
    { title:'Develop', desc:'Implemented the frontend codebase, ensuring pixel-perfect accuracy to design specifications.' },
  ],
  screens:[
    { title:'Job Listing Feed', desc:'Main discovery screen with location-based filtering and skill tags for fast browsing.', placeholder:'Place job listing screenshot here' },
    { title:'Employer Dashboard', desc:'Dashboard for posting roles, managing applications, and tracking activity metrics.', placeholder:'Place dashboard screenshot here' },
    { title:'Worker Profile', desc:'Profile page surfacing availability, skills, and past work history for employers.', placeholder:'Place worker profile screenshot here' },
    { title:'Messaging Interface', desc:'In-platform direct messaging between employer and worker — no external tools needed.', placeholder:'Place messaging screenshot here' },
  ],
  outcomes:[
    { value:'3×', label:'Faster job discovery vs. word-of-mouth methods' },
    { value:'100%', label:'End-to-end ownership — from research to code' },
    { value:'2', label:'User types served seamlessly (workers + employers)' },
  ],
  ctaText:'Want to work together on something',
  prevProject:null,
  nextProject:{ name:'Unknown Bhutan', slug:'/projects/project2' },
}
export default function InNeed() { return <ProjectPage project={project} /> }
