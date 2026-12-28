import type { Project } from "../../types/portfolio.ts";
const marketImages = "projects/night-market";
export const nightMarket: Project = {
  id: "night-market",
  featured: true,
  highlights: [
    {
      icon: "calendar",
      title: "Spot availability",
      detail: "Browse spots by date and zone.",
    },
    {
      icon: "permissions",
      title: "Role-based access",
      detail: "Separate vendor and admin permissions.",
    },
    {
      icon: "ticket",
      title: "Booking limits",
      detail: "Up to three spots per vendor per day.",
    },
    {
      icon: "bookings",
      title: "Booking management",
      detail: "View, edit, and cancel reservations.",
    },
  ],
  title: "Night Market Vendor Spot Booking",
  context: "Academic project",
  role: "Full-Stack Developer",
  summary:
    "A web app for night market vendors to reserve stalls and for administrators to manage spots and reservations.",
  tags: ["Next.js", "React", "Node.js", "Express.js", "MongoDB"],
  overview:
    "Vendors choose a trading date and a zone to see which stalls are available. The market limits each vendor to three spots a day, and two vendors cannot reserve the same spot for the same date.",
  contribution:
    "I built six screens in React for vendors and administrators and developed 15 API endpoints with Node.js and Express. I implemented the booking rules on the server and showed vendors why a reservation was rejected.",
  features: [
    {
      title: "Spot selection",
      detail:
        "The booking screen filters spots by date and zone and disables unavailable options.",
    },
    {
      title: "Reservations",
      detail: "Vendors can review, change, and cancel their bookings.",
    },
    {
      title: "Admin tools",
      detail:
        "Administrators manage spots and reservations across the market. The API checks identity and role before granting access.",
    },
  ],
  stack: [
    { layer: "Frontend", technology: "Next.js, React" },
    { layer: "Backend", technology: "Node.js, Express.js, REST APIs" },
    { layer: "Database", technology: "MongoDB, Mongoose" },
    { layer: "Authentication", technology: "JWT" },
  ],
  flow: {
    title: "Booking a spot",
    steps: [
      "Choose a trading date",
      "Select an available spot",
      "Enter the product type",
      "Confirm the booking",
      "Review in My Booking",
    ],
  },
  decisions: [
    {
      title: "Check availability again on the server",
      detail:
        "A spot can become unavailable after a vendor opens the page. The API checks the requested spot and date before saving. A unique MongoDB index on the pair prevents two bookings for the same spot on the same day.",
    },
    {
      title: "Limit each member to three spots per day",
      detail:
        "The API counts the member’s bookings for the selected date. When a booking is edited, it excludes that booking from the count.",
    },
  ],
  architecture: [
    {
      title: "Web app",
      detail: "Next.js and React render the vendor and admin screens.",
    },
    {
      title: "REST API",
      detail: "Express checks identity, permissions, and booking rules.",
    },
    {
      title: "Database",
      detail: "Mongoose models users, spots, and bookings in MongoDB.",
    },
  ],
  screenshots: [
    {
      src: `${marketImages}/market.jpg`,
      alt: "Jong Lok homepage with a night market and links to browse spots and manage bookings",
      caption: "Market homepage",
    },
    {
      src: `${marketImages}/spots.jpg`,
      alt: "Trading date selector, zone filters, and available spots with sizes and prices",
      caption: "Spot selection",
    },
  ],
  githubUrl: "https://github.com/Phetpt/Night-Market-Vendor-Spot-Booking",
  liveUrl: "https://jonglok-frontend-sigma.vercel.app/",
};
