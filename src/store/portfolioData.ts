export type ProjectCategory = 'Product' | 'Commerce' | 'Platform';

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  dates: string;
  desc: string;
  tags: string[];
  focus: string[];
  achievements: string[];
}

export interface Education {
  school: string;
  campus?: string;
  degree: string;
  period: string;
  status: 'Current' | 'Completed';
}

export interface Project {
  id: string;
  name: string;
  displayName: string;
  kicker: string;
  description: string;
  image: string | null;
  liveUrl: string | null;
  html_url: string;
  language: string;
  topics: string[];
  category: ProjectCategory;
  year: string;
  accent: string;
  index: string;
  featured: boolean;
  contribution: string[];
  buildNote: string;
}

export const portfolioConfig = {
  name: 'Kehinde Razaq',
  shortName: 'Kehinde',
  role: 'Full-Stack Software Developer',
  headline: 'I build the useful, beautifully.',
  bio: 'Full-stack software developer specialising in React, TypeScript, C# and .NET, with a record of improving performance across fast-paced product teams.',
  githubUsername: 'Goldpurp',
  location: 'United Kingdom',
  timezone: 'UK time',
  email: 'kehinderazaq03@gmail.com',
  availability: 'Open to selected opportunities',
  socials: {
    github: 'https://github.com/Goldpurp',
    linkedin: 'https://www.linkedin.com/in/goldpurp',
    twitter: 'https://twitter.com/kehinderazaq',
  },
  education: [
    {
      school: 'Ulster University',
      campus: 'Manchester campus',
      degree: 'MSc Computer Science and Technology',
      period: '2026 — Present',
      status: 'Current',
    },
    {
      school: 'Tai Solarin University of Education',
      degree: 'BSc Computer Science',
      period: '2016 — 2021',
      status: 'Completed',
    },
  ] satisfies Education[],
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'American Sign Language', level: 'Intermediate' },
  ],
  experience: [
    {
      id: 'konvato-intern',
      title: 'Backend Engineer',
      company: 'Konvato',
      period: 'Present',
      dates: '2025 — Present',
      desc: 'Designing scalable server-side features, microservices and secure RESTful APIs with C# and .NET Core while improving data and delivery performance.',
      tags: ['C#', '.NET Core', 'PostgreSQL', 'Microservices', 'AWS'],
      focus: ['Secure APIs and microservices', 'PostgreSQL schema and query optimisation', 'Cloud-aligned backend architecture'],
      achievements: [
        'Designed and implemented 5+ scalable server-side features, microservices and secure RESTful APIs.',
        'Improved complex PostgreSQL query response times by 25% through schema and query optimisation.',
        'Helped reduce deployment cycles by 15% through cross-functional delivery and efficient engineering practices.',
        'Proactively refactored four core codebase components to improve quality and maintainability.',
      ],
    },
    {
      id: 'fanful-junior',
      title: 'Software Developer',
      company: 'Fanful',
      period: '2024—25',
      dates: '2024 — 2025',
      desc: 'Engineered accessible React interfaces, integrated REST APIs and improved application performance while contributing to planning, testing and peer review.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Testing'],
      focus: ['Accessible product interfaces', 'Frontend and REST API integration', 'Performance and platform stability'],
      achievements: [
        'Engineered and maintained 12+ front-end features across three primary application tracks.',
        'Improved application performance by 30% and increased page-load speed by 20%.',
        'Integrated real-time REST API data flows supporting 5,000+ active users.',
        'Diagnosed complex bugs and contributed test cases toward 90%+ test coverage.',
      ],
    },
    {
      id: 'weddn-frontend',
      title: 'Software Developer',
      company: 'Weddn',
      period: '2022—24',
      dates: '2022 — 2024',
      desc: 'Built responsive, high-fidelity product interfaces and reusable component systems while improving page speed, compatibility and registration workflows.',
      tags: ['Responsive UI', 'Component Systems', 'Performance', 'Cross-browser'],
      focus: ['High-fidelity interface implementation', 'Reusable component architecture', 'Web performance and compatibility'],
      achievements: [
        'Constructed 20+ reusable UI components to accelerate future development cycles.',
        'Reduced user bounce rate by 12% through responsive and intuitive interface work.',
        'Cut page-load time by 1.2 seconds through performance and compatibility optimisation.',
        'Automated registration workflows that contributed to an 18% increase in customer retention.',
      ],
    },
    {
      id: 'altschool-junior',
      title: 'Front-End Engineer Intern',
      company: 'AltSchool Africa',
      period: '2021—22',
      dates: '2021 — 2022',
      desc: 'Developed strong frontend engineering foundations through responsive product work, peer review, agile teamwork and production-focused mentorship.',
      tags: ['React', 'JavaScript', 'Git', 'State Management'],
      focus: ['Responsive UI foundations', 'State and component design', 'Git-based team delivery'],
      achievements: [
        'Built 3+ real-world web applications while developing clean-code and state-management practices.',
        'Used Git and GitHub workflows within an agile team environment.',
        'Delivered production-ready frontend features under senior engineering mentorship.',
      ],
    },
  ] satisfies Experience[],
};

export const curatedProjects: Project[] = [
  {
    id: 'moore-hotel-dashboard',
    name: 'MooreHotelAndSuites-Dashboard',
    displayName: 'Moore Hotel Dashboard',
    kicker: 'Hospitality operations',
    description: 'An administrative workspace for managing rooms, guests, reservations, financial reporting, and day-to-day hotel performance.',
    image: '/projects/moore-hotel-dashboard.png',
    liveUrl: 'https://moore-hotel-dashboard.vercel.app',
    html_url: 'https://github.com/Goldpurp/MooreHotelAndSuites-Dashboard',
    language: 'TypeScript',
    topics: ['React', 'TypeScript', 'Dashboard', 'Tailwind CSS'],
    category: 'Product',
    year: '2025',
    accent: '#d8ff5f',
    index: '01',
    featured: true,
    contribution: ['Information-rich admin interface', 'Room and guest management flows', 'Responsive reporting views'],
    buildNote: 'A complex dashboard shaped into clear, scannable workflows for hotel staff.',
  },
  {
    id: 'moore-hotel-userface',
    name: 'MooreHotelAndsuites-UserFace',
    displayName: 'Moore Hotel Booking',
    kicker: 'Guest booking experience',
    description: 'A customer-facing hotel experience for discovering rooms, making reservations, checking out, and managing an account.',
    image: '/projects/moore-hotel-userface.png',
    liveUrl: 'https://moorehotelandsuites.com',
    html_url: 'https://github.com/Goldpurp/MooreHotelAndsuites-UserFace',
    language: 'TypeScript',
    topics: ['React', 'TypeScript', 'Booking', 'UX Design'],
    category: 'Commerce',
    year: '2025',
    accent: '#ff725e',
    index: '02',
    featured: true,
    contribution: ['Room discovery and search', 'Reservation and checkout journey', 'Responsive customer account UI'],
    buildNote: 'A calm booking flow designed to make choosing and reserving a room feel effortless.',
  },
  {
    id: 'bit2naira-web',
    name: 'Bit2Naira-WEB',
    displayName: 'Bit2Naira',
    kicker: 'Digital asset exchange',
    description: 'A web platform for converting digital assets to Nigerian Naira through a focused, approachable trading experience.',
    image: '/projects/bit2naira.png',
    liveUrl: 'https://bit2naira-web.vercel.app',
    html_url: 'https://github.com/Goldpurp/Bit2Naira-WEB',
    language: 'JavaScript',
    topics: ['JavaScript', 'React', 'Crypto', 'Finance'],
    category: 'Platform',
    year: '2024',
    accent: '#8ea8ff',
    index: '03',
    featured: true,
    contribution: ['Conversion-focused interface', 'Trading journey design', 'Responsive financial UI'],
    buildNote: 'A finance interface balancing speed, clarity, and a sense of trust.',
  },
  {
    id: 'goldpurp-vogues',
    name: 'GoldpurpVogues',
    displayName: 'Goldpurp Vogues',
    kicker: 'Fashion storefront',
    description: 'A digital storefront for a fashion boutique, designed around product discovery and a visually-led shopping experience.',
    image: null,
    liveUrl: 'https://goldpurp-vogues.vercel.app',
    html_url: 'https://github.com/Goldpurp/GoldpurpVogues',
    language: 'TypeScript',
    topics: ['React', 'TypeScript', 'Fashion', 'E-Commerce'],
    category: 'Commerce',
    year: '2024',
    accent: '#e5b9ff',
    index: '04',
    featured: false,
    contribution: ['Collection-led browsing', 'Interactive product presentation', 'Responsive commerce layouts'],
    buildNote: 'An editorial storefront where the product imagery leads the experience.',
  },
  {
    id: 'scissor-capstone',
    name: 'Scissor-Capstone-Project',
    displayName: 'Scissor',
    kicker: 'Link management tool',
    description: 'A URL shortening and tracking experience with customized links, QR generation, analytics, and expiration controls.',
    image: null,
    liveUrl: 'https://scissor-capstone-project-three.vercel.app',
    html_url: 'https://github.com/Goldpurp/Scissor-Capstone-Project',
    language: 'TypeScript',
    topics: ['React', 'TypeScript', 'API Integration', 'Analytics'],
    category: 'Product',
    year: '2023',
    accent: '#65e6c4',
    index: '05',
    featured: false,
    contribution: ['Custom short links', 'QR code workflow', 'Click analytics interface'],
    buildNote: 'A compact utility that turns a technical workflow into a friendly product experience.',
  },
  {
    id: 'sign-up-form',
    name: 'sign-up-form',
    displayName: 'Sign-up Flow',
    kicker: 'Accessible onboarding',
    description: 'An accessible account-creation flow with inline validation, useful error feedback, and password guidance.',
    image: null,
    liveUrl: 'https://sign-up-form-goldpurp.vercel.app',
    html_url: 'https://github.com/Goldpurp/sign-up-form',
    language: 'TypeScript',
    topics: ['React', 'TypeScript', 'UX', 'Accessibility'],
    category: 'Product',
    year: '2023',
    accent: '#ffc857',
    index: '06',
    featured: false,
    contribution: ['Real-time field validation', 'Password feedback', 'Keyboard-friendly interaction'],
    buildNote: 'A small surface treated with care for clarity, feedback, and accessibility.',
  },
  {
    id: 'e-commerce',
    name: 'E-Commerce',
    displayName: 'E-Commerce',
    kicker: 'Shopping experience',
    description: 'A storefront with search and filters, a responsive cart, checkout flow, and order tracking.',
    image: null,
    liveUrl: 'https://goldpurp-ecommerce.vercel.app',
    html_url: 'https://github.com/Goldpurp/E-Commerce',
    language: 'TypeScript',
    topics: ['React', 'TypeScript', 'Shopping Cart', 'Context API'],
    category: 'Commerce',
    year: '2023',
    accent: '#ff8fa3',
    index: '07',
    featured: false,
    contribution: ['Product filtering', 'Interactive cart', 'Checkout and order views'],
    buildNote: 'A complete shopping journey built around straightforward product discovery.',
  },
  {
    id: 'altsch-assessment',
    name: 'AltSchAssessment',
    displayName: 'AltSchool Assessment',
    kicker: 'Learning project',
    description: 'An educational assessment interface built with semantic HTML, custom CSS, and client-side interaction.',
    image: null,
    liveUrl: 'https://alt-sch-assessment.vercel.app',
    html_url: 'https://github.com/Goldpurp/AltSchAssessment',
    language: 'HTML',
    topics: ['HTML', 'CSS', 'JavaScript', 'Assessment'],
    category: 'Platform',
    year: '2022',
    accent: '#86c8ff',
    index: '08',
    featured: false,
    contribution: ['Semantic page structure', 'Custom responsive styling', 'Client-side interactions'],
    buildNote: 'An early exploration of strong web foundations and thoughtful interface structure.',
  },
];

export const fetchRepos = async () => curatedProjects;

export const fetchRepoDetail = async (key: string) =>
  curatedProjects.find(
    (project) => project.id.toLowerCase() === key.toLowerCase() || project.name.toLowerCase() === key.toLowerCase(),
  ) ?? null;
