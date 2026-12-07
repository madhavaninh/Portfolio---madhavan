// ---------------------------------------------------------------------------
// All portfolio content lives here. Edit this file to update the site —
// you shouldn't need to touch the component files for text changes.
// ---------------------------------------------------------------------------

export const profile = {
  name: 'Madhavan',
  firstName: 'M.',
  lastName: 'Madhavan',
  role: 'Ai Engineer / Software Engineer',
  tagline:
    'I Build Responsive, Scalable, and User-Centric Web Applications with Clean, Maintainable Code.',
  location: 'Madurai, Tamilnadu',
  email: 'madhavan393939@gmail.com',
  phone: '+91-9514812830',
  linkedin: 'https://www.linkedin.com/in/madhavan-m-46725b293?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  github: '',
  resumeUrl: '/resume.jpeg',
  avatar: '/mad.png',
  creation: '/hero.jpg',
  available: true,
}

export const socials = [
  { label: 'GitHub', href: profile.github, icon: 'github' },
  { label: 'LinkedIn', href: profile.linkedin, icon: 'linkedin' },
  { label: 'Email', href: `mailto:${profile.email}`, icon: 'mail' },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const stack = [
  'React.js',
  'Next.js',
  'JavaScript',
  'TailwindCSS',
  'HTML5',
  'CSS3',
  'Python',
  'Django',
  'REST APIs',
  'Git',
  'GitHub',
  'Vercel',
]

export const about = {
  heading: 'About Me',
  paragraphs: [
    "I'm a results-driven Software Engineer with hands-on experience in front-end development and modern JavaScript tooling. I recently completed a Software Engineering Internship at Grayphite, through the CMIT Internship Program, building responsive and user-centric web applications from the ground up.",
    "I care about writing clean, maintainable code and enjoy the process of turning a rough idea into a polished, working interface — then figuring out how to make it a little faster or a little clearer. Currently looking for a Front-End or Full-Stack role where I can keep building real products and keep growing as an engineer.",
  ],
  details: [
    { label: 'Name', value: 'Madhavan' },
    { label: 'Role', value: 'Software Engineer' },
    { label: 'Based in', value: 'Madurai, Tamil nadu' },
    { label: 'Phone', value: '+91-9514812830' },
    { label: 'Email', value: 'Madhavan393939@gmail.com' },
    { label: 'Focus', value: 'Ai Engineer / Mern-Stack' },
  ],
}

export const education = [
  {
    id: 'matric',
    degree: 'Marticulation',
    field: 'Computer Science',
    school: 'Seventh-Day Adventist School',
    period: '2017 — 2019',
    meta: '494 / 600 Marks',
    status: 'Completed',
  },

  {
    id: 'bs-it',
    degree: 'BCA - Bachelor of Computer Application',
    field: 'Computer Application',
    school: 'The American College',
    period: '2022 — 2025',
    meta: 'CGPA 8.80 / 10.0',
    status: 'Completed',
  },
    {
    id: 'ics',
    degree: 'MCA - Master of Computer Application',
    field: 'Computer Application',
    school: 'Madurai Kamarajar University',
    period: '2025 — 2027',
    meta: 'CGPA 7.00 / 10.0',
    status: 'not Completed',
  },
]

export const certifications = [
  {
    id: 'meta-fe',
    title: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Coursera',
  },
  {
    id: 'ibm-py',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM · Coursera',
  },
]

export const skills = {
  frontend: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'React.js', 'Next.js'],
  backend: ['Python','Flask', 'Django', 'REST APIs'],
  Mernstack:['node.js','React','Mongodb','express.js'],
  tools: ['Git', 'GitHub', 'Vercel', 'Figma', 'VS Code'],
  soft: [
    'Problem Solving',
    'Communication',
    'Team Collaboration',
    'Adaptability',
    'Time Management',
    'Continuous Learning',
  ],
}

export const experience = [
  {
    id: 'Codomax',
    company: 'Codomax —  Internship Program 2025',
    role: 'Software Engineer Intern',
    period: 'may 2025 — june 2025',
    points: [
      'Worked as a Front-End Developer Intern focusing on modern web technologies and responsive UI development.',
      'Developed and maintained responsive web pages using HTML, CSS, JavaScript, Tailwind CSS, React.js, and Next.js.',
      'Built a complete Student Management System with React.js,Node.js,Express.js,and NySQL.',
      'integrate frontend and backend;connect the database;implement CRUD and search.',
      'Built and deployed projects using GitHub, Vercel, and Netlify.',
      'Gained practical experience in component-based architecture and reusable UI development.',
      'Collaborated in an internship environment focused on clean code practices and version control using GitHub.',
    ],
    tags: ['React.js', 'Next.js', 'Tailwind CSS', 'JavaScript'],
  },
]

//  swap `repo` / `live` with your real links, and drop a screenshot into
// /public for each project (see the `image` field) once you have one.
export const projects = [
  {
    id: 'estateflow',
    index: '01',
    title: 'Mini E-Commerce website',
    description:
      'Developed a full stack mini E-commerce website that allows users to browse products, view product details, search for products, add items to their cart, and place orders.',
    tags: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDb'],
    type: 'Mern Stack',
    repo: '',
    live: '',
    // 'https://estateflow-crm1.vercel.app/'
    featured: true,
  },
  {
    id: 'lenz-pricing',
    index: '02',
    title: 'AI-Powered E-commerce with RAG chatbot',
    description:
      'ShopCart is an AI-powered e-commerce web application integrated with a Retrieval-Augmented Generation (RAG) chatbot. It helps users explore products, search for relevant items, and get intelligent product recommendations through natural language queries.',
    tags: ['HTML','CSS',,'JavaScript','Python','Django','MySQL', 'RAG','Postman','Pinecone','Tailwind CSS', 'JavaScript'],
    type: 'Full-Stack',
    repo: '',
    live: '',
    featured: false,
  },
  {
    id: 'flight-results',
    index: '03',
    title: 'Collaborative Project Management Tool',
    description:
      'TaskFlow is a collaborative project management web application inspired by Trello and Asana. It allows users to create and manage group projects, assign tasks to team members, track task progress, and communicate through task-based comments.The application provides an organized project board where team members can collaborate efficiently, manage workloads, and monitor project progress. It includes secure user authentication, project management, task assignment, and team communication features.',
    tags: ['Node.js', 'Tailwind CSS','React.js','Express.js','MongoDB','JWT','Postman','Socket.IO'],
    type: 'Full-Stack',
    repo: '',
    live: '',
    featured: false,
  },
  {
    id: 'ecommerce',
    index: '04',
    title: 'React E-Commerce Platform',
    description:
      'A React-based online store built  — product listings, cart flow, and a fully responsive shopping UI.',
    tags: ['React.js', 'Tailwind CSS', 'JavaScript','MongoDB'],
    type: 'Mern-End',
    repo: '',
    live: '',
    featured: false,
  },
  {
    id: 'more',
    index: '05',
    title: 'More on GitHub',
    description:
      'Mini-projects built while sharpening core front-end fundamentals — components, layouts, and small JavaScript utilities.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'React.js', 'Next.js', 'GitHub'],
    type: 'Self-Learning',
    repo: '',
    live: '',
    featured: false,
  },
]

export const contact = {
  heading: "Let's Build Something.",
  sub: "Have a Role, a Project, or just want to say Hi? My Inbox is Open.",
}