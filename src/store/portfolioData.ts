export type ProjectCategory = 'Events' | 'Fintech' | 'Sports' | 'Hospitality';

export interface Experience {
  id: string;
  title: string;
  company: string;
  dates: string;
  desc: string;
  tags: string[];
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
  problem: string;
  contribution: string[];
  result: string[];
}

export const portfolioConfig = {
  name: 'Kehinde Razaq',
  role: 'Full-Stack Software Developer',
  location: 'United Kingdom',
  photo: null as string | null, // e.g. '/kehinde.jpg', placed in public/. Portrait shape works best.
  email: 'kehinderazaq03@gmail.com',
  phone: '+44 734 439 7646',
  phoneHref: 'tel:+447344397646',
  availability: 'Ready to join your team, or build your project',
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
      title: 'Full-Stack Engineer',
      company: 'Konvato',
      dates: '2025 — Present',
      desc: 'Full-stack work on a crypto-to-naira fintech platform, with most of it in the backend: C# services, APIs and PostgreSQL.',
      tags: ['C#', '.NET Core', 'PostgreSQL', 'Microservices', 'REST APIs'],
      achievements: [
        'Built the complete Beneficiary feature end to end, from the user interface to the backend flow, APIs and database.',
        'Improved complex PostgreSQL query response times by 25% through schema and query optimisation.',
        'Designed and implemented 5+ scalable server-side features, microservices and secure RESTful APIs.',
        'Reduced deployment cycles by 15% through cross-functional delivery and efficient engineering practices.',
        'Proactively refactored four core codebase components to improve quality and maintainability.',
        'Aligned architectural choices with modern cloud infrastructure principles, reducing infrastructure overhead costs by 10%.',
      ],
    },
    {
      id: 'freelance',
      title: 'Full-Stack & AI Automation Engineer',
      company: 'Freelance',
      dates: '2022 — Present',
      desc: 'Building n8n automations, AI agents and fast brochure websites that take manual work off businesses and help them get found.',
      tags: ['n8n', 'AI agents', 'RAG', 'Webhooks', 'REST APIs', 'SSG', 'SEO'],
      achievements: [
        'Design, build and maintain multi-step n8n pipelines with webhooks, custom API nodes, scheduled jobs, conditional routing and error handling.',
        'Engineer context-aware AI agents with tool calling, memory and knowledge-base retrieval for customer enquiries and internal tasks.',
        'Automate data syncing across databases, spreadsheets, CRMs, payment gateways and internal tools, removing manual data entry.',
        'Build responsive, SEO-optimised brochure websites for property, hospitality and commercial clients, with 95+ Lighthouse performance scores.',
      ],
    },
    {
      id: 'fanful-dev',
      title: 'Software Developer',
      company: 'Fanful',
      dates: '2024 — 2025',
      desc: 'Front-end product work on a fan engagement platform for sports teams, from planning and build to testing and peer review.',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Testing'],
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
      dates: '2022 — 2024',
      desc: 'Front-end product work on a wedding planning platform, turning approved designs into pages people use.',
      tags: ['Responsive UI', 'Component Systems', 'Performance', 'Cross-browser'],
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
      dates: '2021 — 2022',
      desc: 'Where I learned to build for production, with mentors and a team around me.',
      tags: ['React', 'JavaScript', 'Git', 'State Management'],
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
    kicker: 'Event ticketing · .NET 9 API, PostgreSQL, Stripe Connect',
    description: 'An event ticketing and booking platform for hosts, from first invite to the door. I built the full product on my own.',
    image: '/projects/vybe.webp',
    liveUrl: null, // add the live link at launch
    topics: ['Next.js', 'React', 'TypeScript', '.NET 9', 'PostgreSQL', 'Supabase', 'React Native', 'Stripe Connect'],
    category: 'Events',
    year: '2026',
    problem: 'A gig, a wedding and a birthday each need a different booking flow, but hosts are usually given one generic form.',
    contribution: ['Public web app, host studio and staff back office in Next.js and React', 'A .NET 9 API with PostgreSQL, background jobs and signed QR tickets for door check-in', 'Stripe Connect payouts and a React Native mobile app'],
    result: [
      'Each occasion has its own booking flow, on one shared codebase',
      'Three website templates that hosts can rent for their own events',
      'Running in staging ahead of launch',
    ],
  },
  {
    id: 'konvato',
    name: 'Konvato',
    displayName: 'Konvato',
    kicker: 'Crypto to naira · C# / .NET, PostgreSQL',
    description:
      'A fintech platform for turning crypto into naira. I work across the full stack, with the backend at its core.',
    image: '/projects/konvato.webp',
    liveUrl: null, // add the live link at launch
    topics: ['C#', '.NET Core', 'PostgreSQL', 'REST APIs', 'Microservices'],
    category: 'Fintech',
    year: '2025',
    problem: 'When a product moves money, the services behind it have to be secure, accurate and fast.',
    contribution: [
      'Built the complete Beneficiary feature, from the user interface to the APIs and database',
      'Designed and built 5+ scalable server-side features and secure RESTful APIs',
      'Optimised PostgreSQL schemas and queries behind the product',
      'Refactored four core components to improve quality and maintainability',
    ],
    result: [
      '25% faster query response times',
      '15% shorter deployment cycles',
      '10% lower infrastructure overhead costs',
    ],
  },
  {
    id: 'swg-lounge',
    name: 'SWG Lounge',
    displayName: 'SWG Lounge',
    kicker: 'Restaurant platform · .NET API, Stripe',
    description: 'A full restaurant platform for a Manchester lounge, joining the guest website to the floor and the kitchen. I built all of it on my own.',
    image: '/projects/swg-lounge.webp',
    liveUrl: null,
    topics: ['React', 'TypeScript', 'Tailwind CSS', '.NET', 'PostgreSQL', 'Supabase', 'Stripe', 'Playwright'],
    category: 'Hospitality',
    year: '2026',
    problem: 'A restaurant and bar needs its menu, bookings and orders to agree everywhere. If the website and the floor are managed separately, guests see old menus and tables clash.',
    contribution: ['Guest site with live menu, table booking with seat picking, and collection, delivery and dine-in ordering', 'Staff dashboard for the menu, kitchen and reservations, on a .NET API', 'Stripe hosted checkout'],
    result: [
      'Staff change the menu once and the guest website follows',
      'Every guest flow up to payment covered by Playwright tests, on desktop and a phone viewport',
    ],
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
    problem: 'Sports teams lose touch with fans between matches. A space that keeps them close has to stay quick and stable while the data is live.',
    contribution: ['12+ front-end features across three product tracks', 'Accessible, responsive UI components in React, TypeScript and Tailwind CSS', 'Real-time REST API data for 5,000+ active users'],
    result: [
      '30% faster application performance',
      '20% faster page loads',
      '90%+ test coverage',
    ],
  },
  {
    id: 'weddn',
    name: 'Weddn',
    displayName: 'Weddn',
    kicker: 'Wedding planning platform',
    description: 'A simpler way to plan a wedding online.',
    image: '/projects/weddn.webp',
    liveUrl: 'https://weddn.co',
    topics: ['React', 'TypeScript', 'UI Components'],
    category: 'Events',
    year: '2022-24',
    problem: 'Planning a wedding involves many screens and forms. They needed to load quickly, work on any device and make signing up easy.',
    contribution: ['20+ reusable UI components', 'Responsive pages built to match the approved designs', 'Automated registration workflows'],
    result: [
      '12% lower bounce rate',
      '1.2 seconds cut from page-load time',
      '18% higher customer retention',
    ],
  },
  {
    id: 'moore-hotel-userface',
    name: 'MooreHotelAndsuites-UserFace',
    displayName: 'Moore Hotel Booking',
    kicker: 'Guest booking experience',
    description: 'The guest-facing booking website for Moore Hotel and Suites.',
    image: '/projects/moore-hotels.webp',
    liveUrl: 'https://moorehotelandsuites.com',
    topics: ['React', 'TypeScript', 'Booking', 'UX Design'],
    category: 'Hospitality',
    year: '2025',
    problem: 'Guests need to find a room, reserve it and check out without friction, on whatever device they have to hand.',
    contribution: ['Room discovery and search', 'Reservation and checkout journey', 'Responsive customer account UI'],
    result: [
      'Live and taking guests from room search to reservation',
    ],
  },
];
