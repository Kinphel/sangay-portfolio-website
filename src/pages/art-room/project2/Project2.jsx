import ProjectPage from '../../../components/ui/ProjectPage'
const project = {
  name:'Unknown Bhutan', tagline:'Travel Platform', year:'2025', role:'UI/UX + Prototyping', platform:'Web Application', accent:'#22C55E', emoji:'🏔️',
  description:"A web-based travel booking platform designed to help tourists discover, plan and book trips across Bhutan — centralising scattered information into one seamless experience.",
  problem:{
    headline:'Why Unknown Bhutan Had to Be Built',
    context:"Bhutan's tourism industry had no single, organised digital home. Travellers wanting to explore the kingdom were forced to piece together information from dozens of scattered, unreliable sources — leading to wasted time, confusion, and missed experiences.",
    desc:'Travellers planning a Bhutan trip faced a fragmented digital landscape — no reliable, central source of truth for destinations, tours, or booking services.',
    bullets:['Travel info scattered across blogs, social media, and unverified sites','No way to compare destinations, tour packages, or pricing in one place',"Tourists arrived underprepared, missing Bhutan's hidden cultural gems",'Local travel businesses had no structured digital presence to reach visitors','Booking required calling agencies individually — slow and unreliable'],
  },
  solution:{
    desc:'Unknown Bhutan is a centralised travel marketplace — one platform where tourists can discover destinations, read detailed guides, compare tours, and book services end-to-end.',
    bullets:['Unified destination explorer with detailed pages per location','Tour listing cards with pricing, duration, and direct booking','Mission-driven About page building trust in the platform','Authenticated user flow — login, register, social OAuth','Responsive, mobile-first design for travellers on the go'],
  },
  contributions:[
    { icon:'🔍', number:'01', title:'User Research', desc:'Investigated how tourists plan Bhutan trips online — identifying gaps, struggles, and user needs.', detail:"I researched how travellers typically plan international trips and specifically how they struggle to find reliable Bhutan information. This informed every design and architecture decision.", bullets:['Competitive audit of travel platforms','Tourist journey mapping','Feature prioritisation from findings','User persona creation'] },
    { icon:'🎨', number:'02', title:'UI/UX Design', desc:'Designed every screen from login to tour detail pages — building a visual system that feels trustworthy and distinctly Bhutanese.', detail:"I designed the entire product interface — creating a visual system that feels distinctly Bhutanese while remaining clean, modern, and trustworthy for international travellers.", bullets:['Wireframes and information architecture','High-fidelity screens in Figma','Design system: type, colour, spacing','Responsive layouts for all breakpoints','Login, register, explore, about, tour pages'] },
    { icon:'▶️', number:'03', title:'Prototyping', desc:'Built an interactive clickable prototype linking all pages together for real user testing before any code was written.', detail:"I built a fully clickable Figma prototype connecting all screens — enabling real usability testing of the complete booking journey before any code was written.", bullets:['Full click-through Figma prototype','User flow: browse → select → book','Interaction states: hover, active, error','Usability testing with feedback rounds'] },
  ],
  process:[
    { title:'Discover', desc:'Research how travellers plan Bhutan trips. Map gaps in existing digital tools.' },
    { title:'Define', desc:'Create personas, journeys, and a prioritised list of platform features.' },
    { title:'Design', desc:'Build wireframes → hi-fi Figma screens → full design system.' },
    { title:'Prototype', desc:'Link all screens into a clickable prototype and run usability tests.' },
  ],
  screens:[
    { title:'Login + Registration', desc:'Auth screens with social OAuth (Facebook, Google), clean form layout, and dramatic forest hero split-panel.', placeholder:'Place login screenshot here' },
    { title:'Homepage Hero', desc:'Full-bleed Bhutan landscape, "Start your journey now" CTA, navigation with Explore / About / Tour tabs.', placeholder:'Place homepage screenshot here' },
    { title:'Explore / Tour Listings', desc:'Destination and tour cards (Buchthang Cultural Tour, Punakha Valley Retro) with pricing and Book Now CTAs.', placeholder:'Place explore screenshot here' },
    { title:'About — Mission + Vision', desc:'Brand story page with cultural mission statement, vision text, and Bhutan landscape photography panels.', placeholder:'Place about screenshot here' },
  ],
  outcomes:[
    { value:'5+', label:'Fully designed screens from research to hi-fi prototype' },
    { value:'100%', label:'End-to-end ownership — research, design and prototype' },
    { value:'1', label:'Centralised platform where Bhutan travel was scattered across dozens of sources' },
  ],
  ctaText:'Interested in working together on something',
  prevProject:{ name:'InNeed', slug:'/projects/inneed' },
  nextProject:{ name:'MealMonkey', slug:'/projects/project3' },
}
export default function Project2() { return <ProjectPage project={project} /> }
