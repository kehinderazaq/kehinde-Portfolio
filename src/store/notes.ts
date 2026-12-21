export interface Note {
  id: string;
  date: string;
  title: string;
  summary: string;
  body: string[];
}

// Add new notes at the top. Keep each one short and based on work you actually did.
export const notes: Note[] = [
  {
    id: 'vybeentry-one-platform-many-occasions',
    date: 'Dec 2026',
    title: 'VybeEntry: one platform, many occasions',
    summary: 'An event ticketing platform where a gig, a wedding and a birthday each get their own flow. What it is and how it is built.',
    body: [
      'VybeEntry lets hosts sell tickets, take RSVPs and run the door for events of any kind. A gig needs tickets and check-in, a wedding needs a guest list, and a birthday needs something lighter, so each occasion gets its own booking flow instead of one generic form.',
      'Hosts can also rent a ready-made event website from three templates. Each template looks up the host from the domain, so many events can share one codebase.',
      'The stack: Next.js, React and TypeScript for the public web app, host studio and staff back office; a .NET 9 API on PostgreSQL with Redis ticket holds and background jobs; Stripe Connect for payouts; and a React Native app. Tickets carry a signed QR code that the host scans at the door.',
      'I build and maintain it end to end, from the guest booking flow to the API and the mobile app. It is currently running in staging.',
    ],
  },
  {
    id: 'swg-lounge-restaurant-platform',
    date: 'Nov 2026',
    title: 'SWG Lounge: a restaurant platform in three parts',
    summary: 'A guest website, a staff dashboard and an API for a Manchester lounge, tested end to end with Playwright.',
    body: [
      'SWG Lounge is a restaurant and bar in Manchester. The platform has three parts: a guest website, a staff dashboard and an API that connects them. The menu guests see is controlled from the dashboard, so staff change it once and the website follows.',
      'Guests can browse the live menu, book a table with individual seat picking, and order for collection, delivery or dine-in, paying through Stripe hosted checkout. Staff get a floor plan, kitchen display, reservations timeline, stock and role-based access.',
      'The stack: React, TypeScript and Tailwind CSS on both front ends, with a .NET API behind them. A Playwright suite runs the guest journeys up to payment, including what happens when two bookings clash, on desktop and a phone viewport.',
      'It is a personal build that I designed and coded myself. It runs locally for now, so there is no public link yet.',
    ],
  },
  {
    id: 'konvato-backend-work',
    date: 'Oct 2026',
    title: 'Full-stack work on a crypto-to-naira platform',
    summary: 'What I build at Konvato, and what I focus on when the work involves money.',
    body: [
      'Konvato is a fintech platform for turning crypto into naira. I built its Beneficiary feature end to end, from the user interface to the backend flow, APIs and database. Much of my other work there is in C# and .NET Core: server-side features, microservices and secure REST APIs.',
      'On the data side I design relational schemas and tune PostgreSQL queries, which made complex queries about 25% faster. I also refactored four core components so the code is easier to read and change.',
      'When a product moves money, I put the most care into validation, authentication and clear error handling. A small gap there costs far more than anywhere else.',
    ],
  },
  {
    id: 'reusable-components-at-weddn',
    date: 'Aug 2026',
    title: 'Why reusable components paid off',
    summary: 'Notes from building 20+ shared UI components on a wedding planning platform.',
    body: [
      'At Weddn I built more than 20 reusable UI components. The first few felt slow to make. After that, new pages came together faster and looked consistent without extra effort.',
      'The lesson I took from it: build the small pieces carefully, such as buttons, inputs and cards, and the larger screens become assembly work instead of design work.',
    ],
  },
];
