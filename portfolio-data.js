/* ============================================================
   PORTFOLIO CONTENT — edit this file to update the site.
   Anything in [square brackets] or marked PLACEHOLDER is invented
   and must be replaced with real information.
   Numbers (years, levels, project counts, stats) are PLACEHOLDERS too.
   ============================================================ */
window.PORTFOLIO = {
  meta: {
    name: 'Ranjithkumar Murugan',
    first: 'Ranjithkumar',
    initials: 'RM',
    roles: ['Full-Stack Developer', 'AI Application Developer', 'AI Software Developer', 'Generative AI Developer', 'AI Automation Developer', 'Software Developer – AI Integration', 'Associate Software Engineer – AI'],
    tagline: 'I build full-stack web apps with React, Next.js and TypeScript, and I am moving my career into AI application development.',
    resumeUrl: 'Resume.dc.html',
    location: 'Chennai, Tamil Nadu, India',
    email: 'mranjithkumarbtech.personal@gmail.com',
    phone: '+91 63816 32309',
  },

  // Section order + which nav item lights up while each is on screen
  sections: [
    { id: 'home', label: 'Home', nav: 'home' },
    { id: 'about', label: 'About', nav: 'about' },
    { id: 'skills', label: 'Skills', nav: 'skills' },
    { id: 'projects', label: 'Projects', nav: 'projects' },
    { id: 'experience', label: 'Experience', nav: 'experience' },
    { id: 'education', label: 'Education', nav: 'education' },
    { id: 'certifications', label: 'Certifications', nav: 'education' },
    { id: 'achievements', label: 'Achievements', nav: 'about' },
    { id: 'hobbies', label: 'Hobbies', nav: 'about' },
    { id: 'testimonials', label: 'Career Growth', nav: 'experience' },
    { id: 'resume', label: 'Resume', nav: 'contact' },
    { id: 'contact', label: 'Contact', nav: 'contact' },
  ],
  nav: [
    { id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' }, { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' }, { id: 'contact', label: 'Contact' },
  ],

  // Slides shown on the hero computer screen (id = section it scrolls to)
  heroSlides: [
    { id: 'skills', label: 'Skills' }, { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certs' }, { id: 'education', label: 'Education' },
    { id: 'hobbies', label: 'Hobbies' }, { id: 'contact', label: 'Contact' },
  ],

  about: {
    paragraphs: [
      "I'm Ranjithkumar, a Senior Quality Analyst at Velocity Made Good (VMG) in Chennai, moving my career into AI application development. Over 7+ years I've grown from Junior Executive to Production Team Lead to Senior Quality Analyst.",
      "My goal is to build AI-powered web applications that remove repetitive work. Years of analysing workflows, catching defects and automating with Google Apps Script, XML and JSON shaped how I build: understand the process first, then automate it. Today I build full-stack apps with React, Next.js, TypeScript and PostgreSQL, and I integrate LLMs into them.",
    ],
    facts: [
      { icon: 'map-pin', label: 'Based in', value: 'Chennai, Tamil Nadu' },
      { icon: 'briefcase', label: 'Experience', value: '7+ years · VMG' },
      { icon: 'zap', label: 'Career goal', value: 'AI Application Developer' },
      { icon: 'sparkles', label: 'Status', value: 'Open to AI & developer roles' },
    ],
  },

  skillCategories: ['All', 'Frontend', 'Backend', 'Database', 'Tools & Others'],
  // years / level (0–100) / projects are PLACEHOLDERS
  skills: [
    { name: 'HTML', cat: 'Frontend', anim: 'SkillHtml', years: 3, level: 95, projects: 25, last: 'Currently using', points: ['Semantic, accessible page structure', 'SEO-friendly markup and meta tags', 'Native form validation', 'Responsive images and media'] },
    { name: 'CSS', cat: 'Frontend', anim: 'SkillCss', years: 3, level: 90, projects: 25, last: 'Currently using', points: ['Flexbox and Grid layouts', 'Keyframe animations and transitions', 'Mobile-first responsive design', 'Custom properties and theming'] },
    { name: 'JavaScript', cat: 'Frontend', anim: 'SkillJs', years: 3, level: 88, projects: 22, last: 'Currently using', points: ['DOM events and manipulation', 'Async/await and the Fetch API', 'ES modules and modern syntax', 'Debugging and performance profiling'] },
    { name: 'TypeScript', cat: 'Frontend', anim: 'SkillTs', years: 1.5, level: 75, projects: 8, last: 'Currently using', points: ['Typed React props and hooks', 'Interfaces, unions and generics', 'Typed API responses', 'Migrating JavaScript codebases'] },
    { name: 'React', cat: 'Frontend', anim: 'SkillReact', years: 2.5, level: 88, projects: 15, last: 'Currently using', points: ['Hooks and custom hooks', 'Context and state management', 'Reusable component libraries', 'Code-splitting and lazy loading'] },
    { name: 'Next.js', cat: 'Frontend', anim: 'SkillNext', years: 1.5, level: 78, projects: 7, last: 'Currently using', points: ['App Router and nested layouts', 'SSR, SSG and ISR', 'Image and font optimisation', 'Route handlers and API routes'] },
    { name: 'Tailwind CSS', cat: 'Frontend', anim: 'SkillTailwind', years: 2, level: 85, projects: 12, last: 'Currently using', points: ['Utility-first layouts', 'Design tokens in the config', 'Dark mode and state variants', 'Rapid builds from Figma'] },
    { name: 'Node.js', cat: 'Backend', anim: 'SkillNode', years: 1.5, level: 72, projects: 8, last: 'Currently using', points: ['REST services and middleware', 'File and stream handling', 'Environment config and scripts', 'npm package workflows'] },
    { name: 'Express', cat: 'Backend', anim: 'SkillExpress', years: 1.5, level: 70, projects: 7, last: 'Currently using', points: ['Routing and controllers', 'JWT authentication', 'Validation and error handling', 'CORS and rate limiting'] },
    { name: 'REST APIs', cat: 'Backend', anim: 'SkillRest', years: 2, level: 80, projects: 14, last: 'Currently using', points: ['Designing clean endpoints', 'Integrating third-party APIs', 'Loading, error and retry states', 'Testing with Postman'] },
    { name: 'MongoDB', cat: 'Database', anim: 'SkillMongo', years: 1.5, level: 70, projects: 7, last: 'Currently using', points: ['Schema design with Mongoose', 'CRUD and aggregation pipelines', 'Indexes for faster queries', 'MongoDB Atlas deployment'] },
    { name: 'PostgreSQL', cat: 'Database', anim: 'SkillMysql', years: 1, level: 65, projects: 2, last: 'Currently using', points: ['Relational schema design', 'Joins, CTEs and grouped queries', 'Indexes and constraints', 'Connecting from Node.js and Next.js'] },
    { name: 'Git & GitHub', cat: 'Tools & Others', anim: 'SkillGit', years: 3, level: 85, projects: 30, last: 'Currently using', points: ['Branching and pull requests', 'Resolving merge conflicts', 'GitHub Actions basics', 'Code review etiquette'] },
    { name: 'Figma', cat: 'Tools & Others', anim: 'SkillFigma', years: 2, level: 75, projects: 18, last: 'Currently using', points: ['Inspecting specs for handoff', 'Auto layout and components', 'Quick wireframes and flows', 'Exporting assets and icons'] },
  ],

  projectCategories: ['All', 'Completed', 'In Progress'],
  // demo / github links: replace '#' with real URLs when available
  projects: [
    { id: 'portfolio', title: 'Personal Portfolio', cat: 'Completed', anim: 'ProjDevfolio', desc: 'This site: an animated, responsive one-page portfolio with a live hero screen.', stack: ['React', 'JavaScript', 'CSS Animation'], demo: '#', github: 'https://github.com/Ranjithkumar-Software-Engineering',
      overview: 'A one-page portfolio with an animated computer screen in the hero, filterable skills and projects, flip-card certifications and a validated contact form.',
      problem: 'Presenting a career move from publishing and quality into AI development in a way recruiters can scan in a minute.',
      features: ['Auto-scrolling hero screen that links to each section', 'Skill cards with their own motion graphics', 'Scroll-triggered reveals and timelines', 'Reduced-motion and keyboard support'],
      role: 'Solo project: content, build and animation.',
      challenges: 'Keeping 30+ animations smooth. Animations pause when off screen and use only transform and opacity.' },
    { id: 'teamflow', title: 'Team Management & Workflow App', cat: 'In Progress', anim: 'ProjTask', desc: 'A full-stack app to plan work, assign tasks and track team workflows.', stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'AI'], demo: '#', github: 'https://github.com/Ranjithkumar-Software-Engineering',
      overview: 'A team workspace with boards, task assignment, workflow stages and progress dashboards, with AI-assisted features planned.',
      problem: 'Small teams track work across sheets and chats. This puts tasks, owners and workflow status in one place.',
      features: ['Kanban boards with workflow stages', 'Task assignment, due dates and priorities', 'Team progress dashboard', 'Planned: AI task summaries and workload suggestions'],
      role: 'Solo project: design, full-stack build and database.',
      challenges: 'In progress. Current focus is the PostgreSQL data model for teams, roles and task history.' },
  ],

  experience: [
    { role: 'Senior Quality Analyst', company: 'Velocity Made Good (VMG)', location: 'Chennai', period: 'Jul 2024 – Present',
      points: ['Analyse workflows to find inefficiencies and put process and quality improvements in place', 'Own quality assurance and operational excellence across production', 'Lead cross-functional work with operations and client teams', 'Use data and automation to reduce manual checks and errors'],
      tags: ['Quality Assurance', 'Operations Management', 'Process Optimisation'] },
    { role: 'Production Team Lead', company: 'Velocity Made Good (VMG)', location: 'Chennai', period: 'Jan 2024 – Jun 2024',
      points: ['Managed end-to-end publishing workflows for quality, accuracy and on-time delivery', 'Led cross-functional teams and drove a 20% efficiency gain through workflow improvements', 'Implemented process improvements and mentored team members'],
      tags: ['Team Leadership', 'Production Operations', 'Client Services'] },
    { role: 'Operational Excellence Executive', company: 'Velocity Made Good (VMG)', location: 'Chennai', period: 'Dec 2021 – Dec 2023',
      points: ['Streamlined workflows and drove efficiency across publishing operations', 'Identified improvement areas with teams and implemented best practices', 'Automated routine tasks with Google Apps Script', 'Managed projects end to end against strict deadlines'],
      tags: ['Google Apps Script', 'Project Management', 'Lean Six Sigma'] },
    { role: 'Junior Executive', company: 'Velocity Made Good (VMG)', location: 'Chennai', period: 'Sep 2019 – Nov 2021',
      points: ['Prepared, formatted and delivered product-level magazines and e-magazines', 'Kept content accurate and consistent on tight deadlines', 'Tracked production with Google Sheets'],
      tags: ['Magazine Management', 'Google Sheets', 'Digital Publishing'] },
  ],

  internships: [],

  education: [
    { degree: 'B.Tech. Information Technology', school: 'Anna University, Tamil Nadu', period: '2015 – 2019', icon: 'EduCap' },
  ],

  certifications: [
    { title: 'AI-Augmented Development: Build, Test & Deploy Apps', issuer: 'LearnzConnect', short: 'AI', date: 'Jun 8, 2026', id: '2ea02ada-af79-4ea1-ba76-0ce6bfacba05', url: 'https://learnzconnect.com/certificates/2ea02ada-af79-4ea1-ba76-0ce6bfacba05' },
    { title: 'Git and GitHub: The Complete Start', issuer: 'LearnzConnect', short: 'GIT', date: 'Apr 8, 2026', id: '3fe9d06c-6d5a-4d05-ba56-db2cbf45994d', url: 'https://learnzconnect.com/certificates/3fe9d06c-6d5a-4d05-ba56-db2cbf45994d' },
    { title: 'Build Real Apps with React, Vite and Redux', issuer: 'LearnzConnect', short: 'RCT', date: 'Apr 8, 2026', id: '01272373-3c8e-4a8c-92c4-8a2af61ce5d7', url: 'https://learnzconnect.com/certificates/01272373-3c8e-4a8c-92c4-8a2af61ce5d7' },
    { title: 'From Coding to AI-Powered Development: One-Day Bootcamp', issuer: 'LearnzConnect', short: 'AI', date: 'Apr 6, 2026', id: 'bf0e7cba-a4a5-4d5d-8d11-316f7ffce3a5', url: 'https://learnzconnect.com/certificates/bf0e7cba-a4a5-4d5d-8d11-316f7ffce3a5' },
    { title: 'Master Fullstack TypeScript + React + Next.js 16: Zero to Production Engineer', issuer: 'LearnzConnect', short: 'TS', date: 'Apr 3, 2026', id: '031a243d-fcd9-4d2e-bca1-0abd189e34fc', url: 'https://learnzconnect.com/certificates/031a243d-fcd9-4d2e-bca1-0abd189e34fc' },
    { title: 'SQL Mastery with MySQL', issuer: 'LearnzConnect', short: 'SQL', date: 'Dec 22, 2025', id: '2b235a3d-ffaf-469b-8ad9-a8f82360074a', url: 'https://learnzconnect.com/certificates/2b235a3d-ffaf-469b-8ad9-a8f82360074a' },
    { title: "Ultimate Beginner's JavaScript Course", issuer: 'LearnzConnect', short: 'JS', date: 'Aug 31, 2025', id: 'a971f055-822e-42de-a1c6-51f7f31b4929', url: 'https://learnzconnect.com/certificates/a971f055-822e-42de-a1c6-51f7f31b4929' },
  ],

  stats: [
    { value: 7, suffix: '+', label: 'Years at VMG' },
    { value: 3, suffix: '', label: 'Promotions earned' },
    { value: 7, suffix: '', label: 'Certifications earned' },
    { value: 14, suffix: '', label: 'Technologies learned' },
    { value: 1, suffix: '', label: 'Project in progress: Team Management application' },
  ],
  highlights: [],

  hobbies: [
    { name: 'Problem Solving', anim: 'HobbyPuzzle', text: 'Breaking big problems into small, testable steps.' },
    { name: 'System Design Thinking', anim: 'HobbySystem', text: 'Thinking in services, data flow and scale.' },
    { name: 'AI Web App Development', anim: 'HobbyAI', text: 'Building apps that put LLMs to practical use.' },
    { name: 'Movies', anim: 'HobbyMovies', text: 'Good stories, any language.' },
    { name: 'Travel', anim: 'HobbyTravel', text: 'Hill stations and new cities.' },
    { name: 'Learning New Tech', anim: 'HobbyReading', text: 'Always on the next course or framework.' },
  ],

  // Career growth at Velocity Made Good (shown in the carousel)
  testimonials: [
    { quote: 'Promoted to Senior Quality Analyst: owning quality assurance, workflow analysis and operational excellence across teams.', name: 'Senior Quality Analyst', role: 'Velocity Made Good (VMG) · Jul 2024 – Present' },
    { quote: 'Promoted to lead the production team: end-to-end publishing workflows, cross-functional delivery and a 20% efficiency gain.', name: 'Production Team Lead', role: 'Velocity Made Good (VMG) · Jan 2024 – Jun 2024' },
    { quote: 'Promoted to drive operational excellence: streamlined workflows, best practices and automation with Google Apps Script.', name: 'Operational Excellence Executive', role: 'Velocity Made Good (VMG) · Dec 2021 – Dec 2023' },
    { quote: 'Joined as Junior Executive in product-level magazine publishing, delivering accurate, high-quality e-magazines on tight deadlines.', name: 'Junior Executive', role: 'Velocity Made Good (VMG) · Sep 2019 – Nov 2021' },
  ],

  socials: [
    { icon: 'github', label: 'GitHub', url: 'https://github.com/Ranjithkumar-Software-Engineering' },
    { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/mranjithkumarbtechit/' },
  ],
};
