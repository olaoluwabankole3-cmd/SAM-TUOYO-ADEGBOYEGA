export const STUDENT_PROFILE = {
  name: 'Sam Tuoyo Adegboyega',
  title: 'Frontend Web Developer & Software Engineer',
  university: 'MIVA Open University',
  studentId: 'MIVA-2025-4576',
  email: 's.adegboyega4576@miva.edu.ng',
  phone: '07067071430',
  avatar: 'https://lh3.googleusercontent.com/d/1EsDHA2NTPrf9R4CS1d610ueY7NTHM4wi',
  welcomeMessage: 'Welcome to my academic and professional portal! Dedicated to excellence in web technologies, modern user experiences, and responsive interface development.',
  bioSummary: 'I am a detail-oriented and technically skilled Software Engineering student with hands-on experience building clean, responsive, and interactive user interfaces. Proficient in semantic HTML5, modern CSS styling layouts (including Tailwind CSS, flexbox, and grid systems), and robust vanilla JavaScript programming (ES6+ & DOM manipulation). Focused on writing clean, clean-styled, and standards-compliant frontend code.',
  careerAspirations: [
    {
      title: 'Frontend Web Developer',
      description: 'Create semantic HTML elements, build responsive, mobile-first layouts with advanced CSS and Tailwind, and implement interactive DOM manipulations with clean JavaScript.'
    },
    {
      title: 'Web Application Architect',
      description: 'Structure complex web applications by enforcing modular architecture, modular JS patterns, and standards-compliant accessible coding standards.'
    },
    {
      title: 'UI/UX Developer Liaison',
      description: 'Bridging the gap between creative layouts and technical execution, translating visual ideas into pristine, standards-compliant web code.'
    }
  ]
};

export const EDUCATION_TIMELINE = [
  {
    id: 'edu-1',
    period: '2024 - Present',
    title: 'Bachelor of Science in Software Engineering (Ongoing)',
    institution: 'MIVA Open University',
    description: 'Deepening knowledge in software engineering, frontend web standards, algorithm design, client-side technologies, and modern web architectures.',
    type: 'education'
  },
  {
    id: 'edu-2',
    period: '2024 - 2025',
    title: 'Advanced Web Development Certification',
    institution: 'Institute for Industrial Technology (IIT)',
    description: 'Immersive practical training covering semantic HTML5 layouts, CSS animations, JavaScript DOM manipulation, event-driven programming, and performance tuning.',
    type: 'education'
  },
  {
    id: 'edu-3',
    period: '2020 - Present',
    title: 'Freelance Frontend Developer & Site Administrator',
    institution: 'CHI Limited & Freelance Portal',
    description: 'Designing, building, and maintaining responsive landing pages, interactive elements, and styling frameworks using clean HTML, CSS, and JavaScript.',
    type: 'experience'
  },
  {
    id: 'edu-4',
    period: '2020 - 2023',
    title: 'OND, Computer Science & Engineering Foundations',
    institution: 'Lagos State Polytechnic',
    description: 'Completed foundational coursework in computer systems, algorithms, database query languages, and introductory web scripting languages.',
    type: 'education'
  }
];

export const TECHNICAL_SKILLS = [
  { name: 'Semantic HTML5 Markup', category: 'Frontend Languages', level: 95 },
  { name: 'CSS3 & Responsive Design', category: 'Styling & Frameworks', level: 92 },
  { name: 'Vanilla JavaScript (ES6+)', category: 'Frontend Languages', level: 88 },
  { name: 'Tailwind CSS Utility Design', category: 'Styling & Frameworks', level: 90 },
  { name: 'DOM Manipulation & Events', category: 'Frontend Languages', level: 87 },
  { name: 'CSS Flexbox & Grid Layouts', category: 'Styling & Frameworks', level: 94 },
  { name: 'Git & Command Line Basics', category: 'Development Tools', level: 85 },
  { name: 'Web Standards & Accessibility', category: 'Development Tools', level: 86 }
];

export const HOBBIES = [
  {
    name: 'Interactive JS Game Tinkering',
    iconName: 'Cpu',
    description: 'Developing small-scale retro 2D games and dynamic puzzle modules using custom canvas APIs and raw vanilla JavaScript logic.'
  },
  {
    name: 'Technical Blog Writing',
    iconName: 'BookOpen',
    description: 'Drafting CSS layout tips, JavaScript optimization techniques, and responsive design checklists to share knowledge with peer web designers.'
  },
  {
    name: 'Algorithm Puzzles',
    iconName: 'Dices',
    description: 'Solving complex programming puzzles, which sharpens procedural analysis, data structure formulation, and critical diagnostic abilities.'
  },
  {
    name: 'UI Wireframing & Prototyping',
    iconName: 'Palette',
    description: 'Designing user interfaces, and then translating them directly into pixel-perfect CSS style parameters.'
  }
];

export const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Semantic Portfolio Template',
    description: 'Designed a highly accessible, standard-compliant personal portfolio utilizing custom layouts, structural grid structures, and interactive theme setups built entirely using vanilla JS.',
    category: 'Web Development',
    tags: ['HTML5', 'CSS3', 'Vanilla JS', 'Flexbox'],
    image: '/src/assets/images/project_portfolio_1782837707167.jpg',
    demoUrl: '#',
    githubUrl: 'https://github.com/sam-tuoyo/semantic-portfolio'
  },
  {
    id: 'proj-2',
    title: 'Interactive Form & Validator',
    description: 'Constructed an interactive checkout portal complete with dynamic password complexity feedback, real-time zip code lookup, and custom validation indicators in raw CSS/JS.',
    category: 'Web Applications',
    tags: ['DOM Events', 'Form Validation', 'RegEx', 'Custom CSS'],
    image: '/src/assets/images/project_study_1782837690607.jpg',
    demoUrl: '#',
    githubUrl: 'https://github.com/sam-tuoyo/interactive-validator'
  },
  {
    id: 'proj-3',
    title: 'Responsive CSS Grid Dashboard',
    description: 'Created a complex multi-column dashboard layout using CSS Grid and Custom Properties, offering seamless responsiveness across all viewports without third-party frameworks.',
    category: 'Responsive Layouts',
    tags: ['CSS Grid', 'Custom Properties', 'Media Queries', 'DOM Nodes'],
    image: '/src/assets/images/project_academic_1782837677318.jpg',
    demoUrl: '#',
    githubUrl: 'https://github.com/sam-tuoyo/grid-dashboard'
  }
];

export const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Complete Flexbox Alignment Worksheet',
    course: 'SEN101 - Introduction to Web Technologies',
    dueDate: '2026-07-06',
    priority: 'High',
    completed: false,
    notes: 'Resolve visual sizing issues inside the flex column and check margin auto behaviors.'
  },
  {
    id: 'task-2',
    title: 'Write JavaScript Form Validator Script',
    course: 'SEN102 - Web Standards & Client-Side Scripting',
    dueDate: '2026-07-10',
    priority: 'High',
    completed: false,
    notes: 'Implement regular expressions for email validations and prevent default on form submission.'
  },
  {
    id: 'task-3',
    title: 'Optimize CSS Grid Media Query Breakpoints',
    course: 'SEN105 - Responsive Web Layouts & Architecture',
    dueDate: '2026-07-14',
    priority: 'Medium',
    completed: true,
    notes: 'Set grid-template-columns to autofit with minmax parameters to prevent overflowing elements.'
  },
  {
    id: 'task-4',
    title: 'Code Semantic Header & Nav with High Contrast',
    course: 'SEN201 - Advanced Web Standards & Accessibility',
    dueDate: '2026-07-20',
    priority: 'Low',
    completed: false,
    notes: 'Review WCAG rules on background color ratios and add proper aria labels to layout tags.'
  }
];
