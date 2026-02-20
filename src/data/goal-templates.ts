export interface GoalTemplate {
  name: string;
  description: string;
  color: string;
  subtasks: string[];
}

export const GOAL_TEMPLATES: GoalTemplate[] = [
  {
    name: "Venue Selection",
    description: "Find and book the perfect venue for your events",
    color: "#f97316", // orange
    subtasks: [
      "Research venue options",
      "Schedule site visits",
      "Compare quotes and packages",
      "Review contracts",
      "Make deposit and confirm booking",
    ],
  },
  {
    name: "Decor Planning",
    description: "Plan and coordinate all decoration elements",
    color: "#f59e0b", // amber
    subtasks: [
      "Research decor companies",
      "Reach out to vendors",
      "Schedule consultation meetings",
      "Review mood boards and designs",
      "Finalize decor package",
    ],
  },
  {
    name: "Catering & Menu",
    description: "Organize food and beverage services",
    color: "#ef4444", // red
    subtasks: [
      "Research catering companies",
      "Schedule tastings",
      "Finalize menu selection",
      "Confirm guest dietary needs",
      "Sign catering contract",
    ],
  },
  {
    name: "Photography & Videography",
    description: "Capture your special moments",
    color: "#8b5cf6", // violet
    subtasks: [
      "Research photographers/videographers",
      "Review portfolios",
      "Schedule consultations",
      "Discuss shot lists and style",
      "Book and sign contract",
    ],
  },
  {
    name: "Invitations & Stationery",
    description: "Design and send wedding invitations",
    color: "#ec4899", // pink
    subtasks: [
      "Finalize guest list",
      "Choose invitation design",
      "Order invitations",
      "Address and send invitations",
      "Track RSVPs",
    ],
  },
  {
    name: "Bridal Outfits",
    description: "Find and fit the perfect wedding attire",
    color: "#06b6d4", // cyan
    subtasks: [
      "Research designers/boutiques",
      "Schedule appointments",
      "Select outfits for each event",
      "Schedule fittings",
      "Finalize accessories and jewelry",
    ],
  },
  {
    name: "Groom Outfits",
    description: "Choose and fit groom's wedding attire",
    color: "#3b82f6", // blue
    subtasks: [
      "Research menswear options",
      "Schedule appointments",
      "Select outfits for each event",
      "Schedule fittings",
      "Finalize accessories",
    ],
  },
  {
    name: "Entertainment & Music",
    description: "Arrange music and entertainment",
    color: "#a855f7", // purple
    subtasks: [
      "Research DJs/bands/performers",
      "Review demos and setlists",
      "Discuss song requests",
      "Book entertainment",
      "Confirm equipment and setup",
    ],
  },
  {
    name: "Mehndi Artist",
    description: "Book mehndi services for the bride and guests",
    color: "#84cc16", // lime
    subtasks: [
      "Research mehndi artists",
      "Review portfolios and designs",
      "Schedule trial session",
      "Book for mehndi event",
      "Confirm guest mehndi services",
    ],
  },
  {
    name: "Hair & Makeup",
    description: "Arrange bridal beauty services",
    color: "#f97316", // orange
    subtasks: [
      "Research makeup artists",
      "Schedule trials",
      "Finalize looks for each event",
      "Book for wedding days",
      "Confirm timing and location",
    ],
  },
  {
    name: "Transportation",
    description: "Coordinate guest and bridal transportation",
    color: "#14b8a6", // teal
    subtasks: [
      "Assess transportation needs",
      "Research rental companies",
      "Book vehicles for bridal party",
      "Arrange guest shuttles if needed",
      "Confirm pickup/dropoff details",
    ],
  },
  {
    name: "Accommodation",
    description: "Arrange lodging for out-of-town guests",
    color: "#6366f1", // indigo
    subtasks: [
      "Identify out-of-town guests",
      "Research nearby hotels",
      "Negotiate group rates",
      "Share accommodation details",
      "Confirm guest bookings",
    ],
  },
  {
    name: "Wedding Favors",
    description: "Select and order guest favors",
    color: "#ec4899", // pink
    subtasks: [
      "Brainstorm favor ideas",
      "Research vendors and pricing",
      "Order favors",
      "Arrange packaging/assembly",
      "Prepare distribution plan",
    ],
  },
  {
    name: "Flowers & Floral",
    description: "Plan floral arrangements and bouquets",
    color: "#ec4899", // pink
    subtasks: [
      "Research florists",
      "Schedule consultations",
      "Choose flower types and colors",
      "Finalize arrangements and bouquets",
      "Confirm delivery schedule",
    ],
  },
];

export const GOAL_COLORS = [
  { value: "#ec4899", label: "Pink" },
  { value: "#f97316", label: "Orange" },
  { value: "#f59e0b", label: "Amber" },
  { value: "#ef4444", label: "Red" },
  { value: "#8b5cf6", label: "Violet" },
  { value: "#a855f7", label: "Purple" },
  { value: "#d946ef", label: "Fuchsia" },
  { value: "#f43f5e", label: "Rose" },
  { value: "#fb923c", label: "Light Orange" },
  { value: "#06b6d4", label: "Cyan" },
  { value: "#3b82f6", label: "Blue" },
  { value: "#6366f1", label: "Indigo" },
  { value: "#14b8a6", label: "Teal" },
  { value: "#eab308", label: "Yellow" },
];
