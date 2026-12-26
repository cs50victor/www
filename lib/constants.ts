type Work = {
  name: string
  description: string
  link: string
  video: string
}

type WorkExperience = {
  company: string
  img_src: string
  title: string
  start: string
  end: string
  link: string
  achievement_summary?: string
}

type SocialLink = {
  label: string
  link: string
}

export const WEBSITE_URL = 'https://vic.so'
export const NAME = 'Victor A.'
export const PROFESSION = 'Senior Software Engineer'
export const DESCRIPTION = 'Victor A. is a senior software engineer on Ramp’s Applied AI team in New York City. Previously at Open Interpreter.'

export const ABOUT = [
  'I’m Victor, a senior software engineer on the Applied AI team at <cursor:ramp>Ramp</cursor> in <cursor:nyc>New York City</cursor>.',
  'Before Ramp, I helped build <cursor:openinterpreter>Open Interpreter</cursor>, a desktop app for editing documents and spreadsheets in plain English.',
  'I’m pursuing a master’s in AI at the University of the Cumberlands. I’m interested in how agents decide when to act and when to ask for permission.',
]

export const CURSOR_IMAGES = {
  nyc: {
    src: 'https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=400&h=400&fit=crop&q=85',
    alt: 'New York City at dusk',
  },
  ramp: {
    src: '/images/ramp-card.webp',
    alt: 'A black Ramp corporate card on a yellow background',
  },
  openinterpreter: {
    src: "https://i.pinimg.com/550x/6c/ba/42/6cba42235e16f44245ce5f6c94ac5b10.jpg",
    alt: "Open Interpreter logo"
  },
  factset: {
    src: "https://avatars.githubusercontent.com/u/660378?s=200&v=4",
    alt: "FactSet Research Systems"
  },
  concorduniversity: {
    src: "https://static.wixstatic.com/media/669cfa_af84ca57b7834090805611e9f0f6d77d~mv2.jpg/v1/fill/w_1000,h_750,al_c,q_85,usm_0.66_1.00_0.01/669cfa_af84ca57b7834090805611e9f0f6d77d~mv2.jpg",
    alt: "Concord University"
  },
  twilio: {
    src: "https://github.com/twilio.png?size=200",
    alt: "Twilio"
  }
};

export const WORKS: Work[] = [
  {
    name: 'jamie',
    description: 'Live AI research companion that listens to conversations and provides real-time web searches. Built with LiveKit for real-time communication and features an interactive timeline UI for exploring search results.',
    link: '/work/jamie',
    video: '/jamie.png',
  },
  {
    name: 'kitt2',
    description: 'Real-time multimodal AI communication system using LiveKit. Renders 3D models into live video streams, enabling interactive AI avatars. Built with TypeScript and Python for the backend streaming capabilities.',
    link: 'https://github.com/cs50victor/kitt2',
    video: 'https://github.com/cs50victor/kitt2/assets/52110451/ef2f8b61-6870-4e44-8718-0f92ef90cefc',
  },
  {
    name: 'buildspace ai',
    description: 'AI-powered discovery platform for buildspace community. Uses Rust for high-performance video transcription, indexes 300+ builder profiles. Features real-time conversational UI via LiveKit for community-backed AI responses.',
    link: 'https://github.com/cs50victor/buildspace',
    video: 'https://github.com/cs50victor/buildspace/assets/52110451/2a0e0750-e21e-4aa9-b856-0a7f7fb9c3b8',
  },
]

const CUMBERLANDS_LOGO = 'https://cdn.shopify.com/s/files/1/0023/7787/5568/collections/1084.jpg'

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Ramp',
    img_src: '/images/ramp.svg',
    title: `${PROFESSION}, Applied AI`,
    achievement_summary: 'I build collaboration features for Ramp’s desktop and web apps.',
    start: '2026',
    end: 'Present',
    link: 'https://ramp.com/',
  },
  {
    company: 'University of the Cumberlands',
    img_src: CUMBERLANDS_LOGO,
    title: 'M.S. in Artificial Intelligence',
    start: '2026',
    end: 'Present',
    link: 'https://www.ucumberlands.edu/academics/graduate/masters-artificial-intelligence',
  },
  {
    company: 'Open Interpreter',
    img_src: CURSOR_IMAGES.openinterpreter.src,
    title: 'Senior Software Engineer',
    achievement_summary: 'I built a sandbox so people could control what code an agent ran on their computers.',
    start: '2024',
    end: '2026',
    link: 'https://www.openinterpreter.com/',
  },
  {
    company: 'University of the Cumberlands',
    img_src: CUMBERLANDS_LOGO,
    title: 'M.S. in Data Science',
    start: '2023',
    end: '2026',
    link: 'https://www.ucumberlands.edu/academics/graduate/masters-data-science',
  },
  {
    company: "FactSet Research Systems Inc.",
    img_src: CURSOR_IMAGES.factset.src,
    title: "Software Engineer",
    achievement_summary: "I built the onboarding API and earned a Trailblazer Award nomination.",
    start: "2022",
    end: "2023",
    link: "https://www.factset.com/",
  },
  {
    company: "Concord University (Department of Physical and Environmental Sciences)",
    img_src: CURSOR_IMAGES.concorduniversity.src,
    title: "Full Stack Software Engineer",
    achievement_summary: "I rebuilt the Microanalytical Laboratory website and prototyped a system for tracking rock samples.",
    start: "2021",
    end: "2022",
    link: "https://github.com/concord-epma/concord-sparrow",
  },
  {
    company: "Twilio",
    img_src: CURSOR_IMAGES.twilio.src,
    title: "Solutions Engineer Intern",
    achievement_summary: "I joined Twilio’s first class of solutions engineering interns.",
    start: "2021",
    end: "2021",
    link: "https://twilio.com/blog/solutions-engineering-intern",
  },
  {
    company: "Concord University",
    img_src: CURSOR_IMAGES.concorduniversity.src,
    title: "B.S. in Computer Science",
    achievement_summary: "Minor in psychology. Graduated cum laude.",
    start: "2018",
    end: "2022",
    link: "https://www.concord.edu/",
  },
  {
    company: "Bonner Foundation",
    img_src: CURSOR_IMAGES.concorduniversity.src,
    title: "Bonner Scholar",
    achievement_summary: "I spent over 1,500 hours gardening, tutoring, and helping run the bike trail program in Athens, West Virginia.",
    start: "2019",
    end: "2022",
    link: "https://www.bonner.org/",
  }
]

export const EMAIL = 'vic8orr@gmail.com'

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Email',
    link: `mailto:${EMAIL}`,
  },
  {
    label: 'GitHub',
    link: 'https://github.com/cs50victor',
  },
  {
    label: 'Twitter',
    link: 'https://twitter.com/vicdotso',
  },
  // {
  //   label: 'LinkedIn',
  //   link: 'https://www.linkedin.com/in/vicdotso',
  // },
  {
    label: 'Substack',
    link: 'https://vicdotso.substack.com/',
  },
  {
    label: 'Cal',
    link: 'https://cal.com/vic-tor/15min',
  },
]

