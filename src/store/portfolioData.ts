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
  role: 'Software Developer',
  headline: 'I build the useful, beautifully.',
  bio: 'Software developer building thoughtful web products from polished React interfaces to dependable .NET services.',
  githubUsername: 'Goldpurp',
  location: 'United Kingdom',
  timezone: 'UK time',
  email: 'kehinderazaq03@gmail.com',
  availability: 'Open to selected opportunities',
  socials: {
    github: 'https://github.com/Goldpurp',
    linkedin: 'https://linkedin.com/in/kehinderazaq',
    twitter: 'https://twitter.com/kehinderazaq',
  },
  experience: [
    {
      id: 'konvato-intern',
      title: 'Backend Engineering Intern',
      company: 'Konvato',
      period: 'Present',
      dates: 'Oct 2025 — Present',
      desc: 'Working with backend and full-stack engineers to bring a startup product to life through backend logic and APIs built with C# and .NET.',
      tags: ['C#', '.NET', 'APIs', 'Backend'],
      focus: ['Backend feature delivery', 'API implementation', 'Cross-functional engineering'],
    },
    {
      id: 'fanful-junior',
      title: 'Junior Developer',
      company: 'Fanful',
      period: '2024—25',
      dates: 'Aug 2024 — May 2025',
      desc: 'Built and maintained front-end features with the engineering team, translating product requirements into functional, user-friendly interfaces.',
      tags: ['React', 'TypeScript', 'UI/UX', 'Code Review'],
      focus: ['Frontend feature delivery', 'Product requirements', 'Team code reviews'],
    },
    {
      id: 'weddn-frontend',
      title: 'Front-End Developer',
      company: 'Weddn',
      period: '2024',
      dates: 'Oct 2024 — Dec 2024',
      desc: 'Designed and built responsive user-facing interfaces in close collaboration with a small startup engineering team.',
      tags: ['React', 'Responsive Design', 'Frontend'],
      focus: ['Responsive interfaces', 'UI implementation', 'Startup collaboration'],
    },
    {
      id: 'fanful-intern',
      title: 'Software Development Intern',
      company: 'Fanful',
      period: '2023',
      dates: 'Mar 2023 — Aug 2023',
      desc: 'Supported feature development by building UI components and contributing to a shared codebase with modern version-control practices.',
      tags: ['UI Components', 'Git', 'Collaboration'],
      focus: ['Reusable UI components', 'Shared codebases', 'Version control'],
    },
    {
      id: 'altschool-junior',
      title: 'Junior Front-End Engineer',
      company: 'AltSchool Africa',
      period: '2021—23',
      dates: 'Aug 2021 — Jan 2023',
      desc: 'Built responsive interfaces, improved user experience, and grew through team projects and collaborative code review.',
      tags: ['React', 'JavaScript', 'CSS', 'Teamwork'],
      focus: ['Frontend foundations', 'Responsive design', 'Collaborative learning'],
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
    liveUrl: 'https://moore-hotel-userface.vercel.app',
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
