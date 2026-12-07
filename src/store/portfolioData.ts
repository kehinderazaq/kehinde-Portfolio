export type ProjectCategory = 'Events' | 'Fintech' | 'Sports' | 'Hospitality';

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
  topics: string[];
  category: ProjectCategory;
  year: string;
  contribution: string[];
  buildNote: string;
}

export const portfolioConfig = {
  name: 'Kehinde Razaq',
  shortName: 'Kehinde',
  role: 'Full-Stack Software Developer',
  location: 'United Kingdom',
  email: 'kehinderazaq03@gmail.com',
  phone: '+44 734 439 7646',
  phoneHref: 'tel:+447344397646',
  availability: 'Open to full-stack roles · UK, remote or hybrid',
  socials: {
    github: 'https://github.com/kehinderazaq',
    linkedin: 'https://www.linkedin.com/in/kehinderazaq',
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
      id: 'konvato',
      title: 'Backend Engineer',
      company: 'Konvato',
      period: 'Present',
      dates: '2025 — Present',
      desc: 'Designing scalable server-side features, microservices and secure RESTful APIs with C# and .NET Core while improving data and delivery performance.',
      tags: ['C#', '.NET Core', 'PostgreSQL', 'Microservices', 'Azure'],
      focus: ['Secure APIs and microservices', 'PostgreSQL schema and query optimisation', 'Cloud-aligned, scalable backend architecture'],
      achievements: [
        'Designed and implemented 5+ scalable server-side features, microservices and secure RESTful APIs.',
        'Improved complex PostgreSQL query response times by 25% through schema and query optimisation.',
        'Helped reduce deployment cycles by 15% through cross-functional delivery and efficient engineering practices.',
        'Proactively refactored four core codebase components to improve quality and maintainability.',
        'Aligned architectural choices with modern cloud infrastructure principles, reducing infrastructure overhead costs by 10%.',
      ],
    },
    {
      id: 'fanful-dev',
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
      id: 'altschool',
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
        'Delivered production-ready frontend features under engineering mentorship.',
      ],
    },
  ] satisfies Experience[],
};

export const curatedProjects: Project[] = [
  {
    id: 'vybe',
    name: 'VybeEntry',
    displayName: 'VybeEntry',
    kicker: 'Event ticketing platform',
    description: 'An event ticketing and booking platform for gigs, weddings, birthdays and conferences, with hosting tools, door check-in and paid white-label event sites.',
    image: '/projects/vybe.webp',
    liveUrl: null, // add the live link at launch
    topics: ['Next.js', 'React', 'TypeScript', '.NET 9', 'PostgreSQL', 'React Native', 'Stripe Connect'],
    category: 'Events',
    year: '2026',
    contribution: ['Public web app, host studio and staff back office in Next.js and React', 'A .NET 9 API with PostgreSQL, background jobs and signed QR tickets for door check-in', 'Stripe Connect payouts and a React Native mobile app'],
    buildNote: 'A personal full-stack product I build end to end: the guest booking flow, hosting tools for organisers, three website templates, the API behind them and a mobile app. Currently in staging.',
  },
  {
    id: 'konvato',
    name: 'Konvato',
    displayName: 'Konvato',
    kicker: 'Stablecoin to fiat platform',
    description:
      'A platform for converting stablecoins (USDT, USDC) to fiat. I work on the backend: server-side features, microservices and secure REST APIs in C# and .NET Core, with optimised PostgreSQL data.',
    image: '/projects/konvato.webp',
    liveUrl: null, // add the live link at launch
    topics: ['C#', '.NET Core', 'PostgreSQL', 'REST APIs', 'Microservices'],
    category: 'Fintech',
    year: '2025',
    contribution: [
      'Designed and built 5+ scalable server-side features and secure RESTful APIs',
      'Optimised PostgreSQL schemas and queries for 25% faster responses',
      'Refactored four core components to improve quality and maintainability',
    ],
    buildNote: 'A backend-first role: reliable APIs and fast queries that the product can lean on.',
  },
  {
    id: 'swg-lounge',
    name: 'SWG Lounge',
    displayName: 'SWG Lounge',
    kicker: 'Restaurant, bar and ordering platform',
    description: 'A full restaurant platform for a Manchester lounge: a guest website with live menu, table booking and checkout, a staff dashboard for the floor and kitchen, and a .NET API that connects them.',
    image: '/projects/swg-lounge.webp',
    liveUrl: null,
    topics: ['React', 'TypeScript', 'Tailwind CSS', '.NET', 'Stripe', 'Playwright'],
    category: 'Hospitality',
    year: '2026',
    contribution: ['Guest site with live menu, table booking with seat picking, and collection, delivery and dine-in ordering', 'Staff dashboard that controls the menu, kitchen and reservations the website shows', 'Stripe hosted checkout and a Playwright suite covering every guest flow up to payment'],
    buildNote: 'A personal full-stack build, from the interface to the API and data layer. Currently running locally, so there is no public link yet.',
  },
  {
    id: 'fanful',
    name: 'Fanful',
    displayName: 'Fanful',
    kicker: 'Sports fan engagement',
    description: 'A "digital stadium" for sports teams: owned social feeds, live chat, commerce and gamified rewards that keep fans engaged long after the final whistle.',
    image: '/projects/fanful.webp',
    liveUrl: 'https://fanful.app',
    topics: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    category: 'Sports',
    year: '2024-25',
    contribution: ['12+ front-end features across 3 product tracks', '30% faster app performance, 20% faster page loads', 'Real-time REST API data for 5,000+ active users'],
    buildNote: 'Product work as a Software Developer at Fanful: accessible React interfaces, API integrations and the test coverage that kept them stable.',
  },
  {
    id: 'weddn',
    name: 'Weddn',
    displayName: 'Weddn',
    kicker: 'Wedding planning platform',
    description: 'A wedding planning platform with responsive layouts, reusable UI components and automated registration workflows.',
    image: '/projects/weddn.webp',
    liveUrl: 'https://weddn.co',
    topics: ['React', 'TypeScript', 'UI Components'],
    category: 'Events',
    year: '2022-24',
    contribution: ['20+ reusable UI components', 'Page-load time cut by 1.2 seconds', 'Registration workflow automation lifting retention by 18%'],
    buildNote: 'Front-end work as a Software Developer at Weddn, turning high-fidelity designs into pixel-perfect, fast, responsive pages.',
  },
  {
    id: 'moore-hotel-userface',
    name: 'MooreHotelAndsuites-UserFace',
    displayName: 'Moore Hotel Booking',
    kicker: 'Guest booking experience',
    description: 'A customer-facing hotel experience for discovering rooms, making reservations, checking out, and managing an account.',
    image: '/projects/moore-hotels.webp',
    liveUrl: 'https://moorehotelandsuites.com',
    topics: ['React', 'TypeScript', 'Booking', 'UX Design'],
    category: 'Hospitality',
    year: '2025',
    contribution: ['Room discovery and search', 'Reservation and checkout journey', 'Responsive customer account UI'],
    buildNote: 'A calm booking flow designed to make choosing and reserving a room feel effortless.',
  },
];
