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
    headline: 'AI Full-Stack Developer | Digital Publishing & Quality Operations',
    roles: ['AI Full-Stack Developer', 'Full-Stack Developer', 'AI Application Developer', 'Senior Quality Analyst', 'Digital Publishing Specialist'],
    tagline: 'AI full-stack developer with 7+ years in digital publishing and quality operations. I build web apps with React, Next.js, TypeScript, Node.js and PostgreSQL using AI-augmented development.',
    resumeUrl: 'assets/Ranjithkumar M Resume Dec 2026.pdf',
    location: 'Chennai, Tamil Nadu',
    email: 'mranjithkumar.career@gmail.com',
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
      "I'm Ranjithkumar, a digital publishing professional with 7+ years at VMG Group Services (India) Private Limited in Chennai. I grew from Junior Executive to Operational Excellence Executive, Production Team Lead and now Senior Quality Analyst, working in magazine and e-magazine production, content quality assurance and workflow improvement, including a 20% efficiency gain.",
      "I'm also a self-taught full-stack and AI web application developer with 7 certifications. I build projects in React, Next.js, TypeScript, Node.js and PostgreSQL using AI-augmented development with Claude Code. I'm looking for AI Full-Stack Developer and digital publishing roles.",
    ],
    facts: [
      { icon: 'map-pin', label: 'Based in', value: 'Chennai, Tamil Nadu' },
      { icon: 'briefcase', label: 'Experience', value: '7+ years · VMG Group Services' },
      { icon: 'zap', label: 'Focus', value: 'AI Full-Stack Development' },
      { icon: 'sparkles', label: 'Status', value: 'Open to AI full-stack & publishing roles' },
    ],
  },

  skillCategories: ['All', 'Frontend', 'Backend & Data', 'AI Development', 'Cloud & Tools', 'Publishing'],
  // years / level (0–100) / projects are estimates: adjust as needed
  skills: [
    { name: 'JavaScript', cat: 'Frontend', anim: 'SkillJs', years: 1.5, level: 85, projects: 10, last: 'Currently using', points: ['ES6+ syntax and modules', 'Async/await and the Fetch API', 'DOM events and manipulation', 'Debugging in the browser'] },
    { name: 'TypeScript', cat: 'Frontend', anim: 'SkillTs', years: 1, level: 78, projects: 4, last: 'Currently using', points: ['Typed React props and hooks', 'Interfaces, unions and generics', 'Typed API contracts', 'Strict mode across full-stack apps'] },
    { name: 'React & Redux', cat: 'Frontend', anim: 'SkillReact', years: 1, level: 82, projects: 6, last: 'Currently using', points: ['Hooks and custom hooks', 'Redux state management', 'Reusable component libraries', 'Vite-based app builds'] },
    { name: 'Next.js 16', cat: 'Frontend', anim: 'SkillNext', years: 1, level: 78, projects: 3, last: 'Currently using', points: ['App Router and nested layouts', 'Server components and route handlers', 'Image and font optimisation', 'Used in CareerPilot AI and PubFlow'] },
    { name: 'HTML & CSS', cat: 'Frontend', anim: 'SkillHtml', years: 1.5, level: 88, projects: 10, last: 'Currently using', points: ['Semantic, accessible markup', 'Flexbox and Grid layouts', 'Responsive web design', 'Keyframe animations'] },
    { name: 'Tailwind CSS & shadcn/ui', cat: 'Frontend', anim: 'SkillTailwind', years: 1, level: 82, projects: 4, last: 'Currently using', points: ['Utility-first layouts', 'Design tokens and theming', 'shadcn/ui component system', 'Designed the CareerPilot AI design system'] },
    { name: 'Node.js & Express', cat: 'Backend & Data', anim: 'SkillNode', years: 1, level: 72, projects: 4, last: 'Currently using', points: ['REST services and middleware', 'Validation and error handling', 'Environment config and scripts', 'npm package workflows'] },
    { name: 'NestJS', cat: 'Backend & Data', anim: 'SkillExpress', years: 0.5, level: 68, projects: 1, last: 'Currently using', points: ['Modules, controllers and services', 'Role-based access guards', 'DTO validation', 'API layer for PubFlow'] },
    { name: 'REST APIs', cat: 'Backend & Data', anim: 'SkillRest', years: 1, level: 78, projects: 6, last: 'Currently using', points: ['Designing clean endpoints', 'Integrating third-party APIs', 'Loading, error and retry states', 'Testing with Postman'] },
    { name: 'Prisma & PostgreSQL', cat: 'Backend & Data', anim: 'SkillMysql', years: 0.5, level: 70, projects: 2, last: 'Currently using', points: ['Relational schema design', 'Prisma migrations and queries', 'Joins, indexes and constraints', 'Data model for a 100+ person team'] },
    { name: 'MySQL & SQL', cat: 'Backend & Data', anim: 'SkillMongo', years: 1, level: 75, projects: 3, last: 'Currently using', points: ['SELECT, joins and aggregations', 'Subqueries and CTEs', 'Schema design and normalisation', 'SQL Mastery with MySQL certified'] },
    { name: 'AI-Augmented Development', cat: 'AI Development', anim: 'SkillJs', years: 1, level: 82, projects: 5, last: 'Currently using', points: ['Building apps with Claude Code', 'LLM API integration', 'Prompt engineering', 'AI agents and automated workflows'] },
    { name: 'Git & GitHub', cat: 'Cloud & Tools', anim: 'SkillGit', years: 1, level: 82, projects: 10, last: 'Currently using', points: ['Branching and pull requests', 'Resolving merge conflicts', 'GitHub Pages deployment', 'Clean commit history'] },
    { name: 'Azure & Linux VMs', cat: 'Cloud & Tools', anim: 'SkillRest', years: 0.5, level: 65, projects: 2, last: 'Currently using', points: ['Deploying web apps to the cloud', 'Linux server setup and nginx', 'HTTPS with Let\'s Encrypt', 'Azure for CareerPilot AI'] },
    { name: 'VS Code, Postman & Figma', cat: 'Cloud & Tools', anim: 'SkillFigma', years: 1, level: 78, projects: 8, last: 'Currently using', points: ['Screen and design-system design in Figma', 'API testing with Postman', 'Productive VS Code workflows', 'Design-to-code handoff'] },
    { name: 'Canvasflow & Adobe', cat: 'Publishing', anim: 'SkillCss', years: 7, level: 92, projects: 100, last: 'Currently using', points: ['Canvasflow digital editions', 'Adobe InDesign layout', 'Adobe Photoshop image work', 'Apple News+ and iCloud News Publisher'] },
    { name: 'XML, JSON & Apps Script', cat: 'Publishing', anim: 'SkillRest', years: 7, level: 88, projects: 50, last: 'Currently using', points: ['XML and JSON content workflows', 'Google Sheets with Apps Script analytics', 'Airtable job tracking', 'Automating repetitive publishing tasks'] },
  ],

  projectCategories: ['All', 'Completed', 'In Development'],
  // demo / github links: replace '#' with real URLs when available
  projects: [
    { id: 'careerpilot', title: 'CareerPilot AI', cat: 'In Development', anim: 'ProjChat', desc: 'AI career assistant with ATS resume tailoring, job application tracking and guided learning tracks.', stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Azure'], demo: '#', github: 'https://github.com/Ranjithkumar-Software-Engineering',
      overview: 'An AI career assistant that tailors resumes for applicant tracking systems, tracks job applications and guides learners through structured learning tracks.',
      problem: 'Job seekers juggle resume versions, application spreadsheets and scattered learning. CareerPilot AI puts all three in one AI-assisted workspace.',
      features: ['ATS resume tailoring with AI', 'Job application tracking', 'Guided learning tracks', 'AI English trainer with Tamil explanations'],
      role: 'Solo project: designed all screens and the design system, and building the full-stack app.',
      challenges: 'In development. Designing a consistent design system and reliable AI prompts for resume tailoring.' },
    { id: 'pubflow', title: 'PubFlow: Team Operations Platform', cat: 'In Development', anim: 'ProjTask', desc: 'Role-based app replacing Google Sheets and Airtable for a 100+ person publishing team, with 5 user roles.', stack: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL'], demo: '#', github: 'https://github.com/Ranjithkumar-Software-Engineering',
      overview: 'A team operations platform for a 100+ person publishing team, replacing spreadsheets and Airtable with one role-based app.',
      problem: 'Attendance, leave, rosters and magazine schedules lived across Google Sheets and Airtable, making tracking slow and error-prone.',
      features: ['5 user roles with role-based access', 'Attendance, leave and rosters', 'Magazine schedules and task tracking', 'SOPs, dashboards and alerts'],
      role: 'Solo project: design, full-stack build and database.',
      challenges: 'In development. Modelling roles, schedules and task history in PostgreSQL with Prisma.' },
    { id: 'portfolio', title: 'Personal Portfolio Website', cat: 'Completed', anim: 'ProjDevfolio', desc: 'Responsive, accessible portfolio with an animated hero, filterable projects and a validated contact form.', stack: ['React', 'JavaScript', 'CSS Animation'], demo: 'https://ranjithkumar.duckdns.org/', github: 'https://github.com/Ranjithkumar-Software-Engineering/portfolio',
      overview: 'A one-page portfolio with an animated computer screen in the hero, filterable skills and projects, flip-card certifications and a validated contact form.',
      problem: 'Presenting digital publishing experience and full-stack AI development skills in a way recruiters can scan in a minute.',
      features: ['Auto-scrolling hero screen that links to each section', 'Filterable skills and projects', 'Scroll-triggered reveals and timelines', 'Reduced-motion and keyboard support'],
      role: 'Solo project: content, build, animation and deployment.',
      challenges: 'Keeping 30+ animations smooth. Animations pause when off screen and use only transform and opacity.' },
  ],

  experience: [
    { role: 'Senior Quality Analyst', company: 'VMG Group Services (India) Pvt Ltd', location: 'Chennai', period: 'Jul 2024 – Present',
      points: ['Lead quality initiatives across publishing workflows to reduce defects and improve delivery consistency', 'Run root cause analysis with stakeholders', 'Build internal analytics in Google Sheets with Apps Script'],
      tags: ['Quality Assurance', 'Root Cause Analysis', 'Apps Script'] },
    { role: 'Production Team Lead', company: 'VMG Group Services (India) Pvt Ltd', location: 'Chennai', period: 'Jan 2024 – Jun 2024',
      points: ['Led end-to-end magazine production, delivering on deadline', 'Achieved a 20% efficiency gain', 'Mentored team members and introduced best practices', 'Coordinated with clients on quality requirements'],
      tags: ['Team Leadership', 'Magazine Production', 'Client Coordination'] },
    { role: 'Operational Excellence Executive', company: 'VMG Group Services (India) Pvt Ltd', location: 'Chennai', period: 'Dec 2021 – Dec 2023',
      points: ['Drove lean process improvements, KPI tracking and internal audits', 'Audited against publishing quality benchmarks', 'Worked across departments to introduce lean, efficiency-driven practices in digital publishing workflows'],
      tags: ['Lean Six Sigma', 'KPI Tracking', 'Internal Audits'] },
    { role: 'Junior Executive', company: 'VMG Group Services (India) Pvt Ltd', location: 'Chennai', period: 'Sep 2019 – Nov 2021',
      points: ['Produced magazines and e-magazines: layout, formatting and design QA', 'Worked with InDesign, XML and CMS', 'Supported content teams to ensure publishing accuracy across digital platforms'],
      tags: ['Adobe InDesign', 'XML', 'Digital Publishing'] },
  ],

  internships: [],

  education: [
    { degree: 'B.Tech, Information Technology', school: 'Anna University', period: '2016 – 2019', icon: 'EduCap' },
    { degree: 'Diploma, Computer Technology', school: 'Government Polytechnic College', period: '2013 – 2016', icon: 'EduBook' },
  ],

  certifications: [
    { title: 'AI-Augmented Development: Build, Test & Deploy Apps', issuer: 'LearnzConnect', short: 'AI', date: 'Jun 8, 2026', id: '2ea02ada-af79-4ea1-ba76-0ce6bfacba05', url: 'https://learnzconnect.com/certificates/2ea02ada-af79-4ea1-ba76-0ce6bfacba05' },
    { title: 'Git and GitHub: The Complete Start', issuer: 'LearnzConnect', short: 'GIT', date: 'Apr 8, 2026', id: '3fe9d06c-6d5a-4d05-ba56-db2cbf45994d', url: 'https://learnzconnect.com/certificates/3fe9d06c-6d5a-4d05-ba56-db2cbf45994d' },
    { title: 'Build Real Apps with React, Vite and Redux', issuer: 'LearnzConnect', short: 'RCT', date: 'Apr 8, 2026', id: '01272373-3c8e-4a8c-92c4-8a2af61ce5d7', url: 'https://learnzconnect.com/certificates/01272373-3c8e-4a8c-92c4-8a2af61ce5d7' },
    { title: 'From Coding to AI-Powered Development Bootcamp', issuer: 'LearnzConnect', short: 'AI', date: 'Apr 6, 2026', id: 'bf0e7cba-a4a5-4d5d-8d11-316f7ffce3a5', url: 'https://learnzconnect.com/certificates/bf0e7cba-a4a5-4d5d-8d11-316f7ffce3a5' },
    { title: 'Master Fullstack TypeScript + React + Next.js 16', issuer: 'LearnzConnect', short: 'TS', date: 'Apr 3, 2026', id: '031a243d-fcd9-4d2e-bca1-0abd189e34fc', url: 'https://learnzconnect.com/certificates/031a243d-fcd9-4d2e-bca1-0abd189e34fc' },
    { title: 'SQL Mastery with MySQL', issuer: 'LearnzConnect', short: 'SQL', date: 'Dec 22, 2025', id: '2b235a3d-ffaf-469b-8ad9-a8f82360074a', url: 'https://learnzconnect.com/certificates/2b235a3d-ffaf-469b-8ad9-a8f82360074a' },
    { title: "Ultimate Beginner's JavaScript Course", issuer: 'LearnzConnect', short: 'JS', date: 'Aug 31, 2025', id: 'a971f055-822e-42de-a1c6-51f7f31b4929', url: 'https://learnzconnect.com/certificates/a971f055-822e-42de-a1c6-51f7f31b4929' },
    { title: 'Lean Six Sigma Green Belt', issuer: 'Lean Six Sigma', short: 'LSS', date: 'Certified', id: '—', url: '#' },
  ],

  stats: [
    { value: 7, suffix: '+', label: 'Years in digital publishing' },
    { value: 3, suffix: '', label: 'Promotions at VMG' },
    { value: 20, suffix: '%', label: 'Efficiency gain as Team Lead' },
    { value: 8, suffix: '', label: 'Certifications incl. Lean Six Sigma' },
    { value: 100, suffix: '+', label: 'Team members served by PubFlow' },
  ],
  highlights: [],

  hobbies: [
    { name: 'Problem Solving', anim: 'HobbyPuzzle', text: 'Breaking big problems into small, testable steps.' },
    { name: 'System Design Thinking', anim: 'HobbySystem', text: 'Thinking in services, data flow and scale.' },
    { name: 'AI Web App Development', anim: 'HobbyAI', text: 'Building apps that put LLMs to practical use.' },
    { name: 'Movies', anim: 'HobbyMovies', text: 'Good stories, any language.' },
    { name: 'Travel', anim: 'HobbyTravel', text: 'Hill stations and new cities.' },
    { name: 'Learning New Tech', anim: 'HobbyReading', text: 'Seven certifications and counting.' },
  ],

  // Career growth at Velocity Made Good (shown in the carousel)
  testimonials: [
    { quote: 'Promoted to Senior Quality Analyst: leading quality initiatives across publishing workflows, root cause analysis with stakeholders and internal analytics with Apps Script.', name: 'Senior Quality Analyst', role: 'VMG Group Services · Jul 2024 – Present' },
    { quote: 'Promoted to lead magazine production end to end: on-deadline delivery, a 20% efficiency gain, mentoring and client quality coordination.', name: 'Production Team Lead', role: 'VMG Group Services · Jan 2024 – Jun 2024' },
    { quote: 'Promoted to drive operational excellence: lean process improvements, KPI tracking and internal audits against publishing quality benchmarks.', name: 'Operational Excellence Executive', role: 'VMG Group Services · Dec 2021 – Dec 2023' },
    { quote: 'Joined as Junior Executive producing magazines and e-magazines: layout, formatting and design QA with InDesign, XML and CMS.', name: 'Junior Executive', role: 'VMG Group Services · Sep 2019 – Nov 2021' },
  ],

  socials: [
    { icon: 'github', label: 'GitHub', url: 'https://github.com/Ranjithkumar-Software-Engineering' },
    { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/mranjithkumarbtechit/' },
  ],
};
