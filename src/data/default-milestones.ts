interface TaskTemplate {
  title: string;
  description?: string;
}

interface MilestoneTemplate {
  title: string;
  description: string;
  monthsBefore: number;
  tasks: TaskTemplate[];
}

export const defaultMilestones: MilestoneTemplate[] = [
  {
    title: "12+ Months Before: Initial Planning",
    description: "Set the foundation for your wedding planning journey",
    monthsBefore: 12,
    tasks: [
      { title: "Set overall budget with both families" },
      { title: "Decide on number of events (nikkah, mehndi, walima, etc.)" },
      { title: "Choose cultural traditions to incorporate" },
      { title: "Start venue research for each event" },
      { title: "Decide on Islamic scholar or imam for nikkah" },
      { title: "Begin creating the master guest list" },
    ],
  },
  {
    title: "9-10 Months Before: Venues & Vendors",
    description: "Lock in your major bookings",
    monthsBefore: 9,
    tasks: [
      { title: "Book venues for each event" },
      { title: "Book photographer and videographer" },
      { title: "Research and book halal caterer" },
      { title: "Book mehndi artist" },
      { title: "Start researching decorators for each event" },
    ],
  },
  {
    title: "6 Months Before: Details & Design",
    description: "Start making the detail decisions",
    monthsBefore: 6,
    tasks: [
      { title: "Finalize guest list with both families" },
      { title: "Order or design invitations" },
      { title: "Choose outfits for nikkah" },
      { title: "Choose outfits for mehndi and other events" },
      { title: "Book DJ or music (nasheed artist, dhol player, etc.)" },
      { title: "Plan seating arrangements (gender-separated if needed)" },
      { title: "Book decorator for each event" },
    ],
  },
  {
    title: "3 Months Before: Confirmations",
    description: "Confirm all bookings and start finalizing details",
    monthsBefore: 3,
    tasks: [
      { title: "Send out invitations or save-the-dates" },
      { title: "Confirm all vendor bookings" },
      { title: "Discuss and finalize mahr amount" },
      { title: "Arrange nikkah-nama (marriage contract) paperwork" },
      { title: "Begin RSVP tracking" },
      { title: "Schedule outfit fittings" },
    ],
  },
  {
    title: "1 Month Before: Final Preparations",
    description: "The final push before celebrations begin",
    monthsBefore: 1,
    tasks: [
      { title: "Confirm final headcount for caterer (per event)" },
      { title: "Confirm venue layouts and decor details" },
      { title: "Final outfit fittings" },
      { title: "Finalize walima menu" },
      { title: "Assign day-of coordinator for each event" },
      { title: "Send RSVP reminders to pending guests" },
      { title: "Create day-of timeline for each event" },
    ],
  },
  {
    title: "Week Of: Final Details",
    description: "The final countdown to your celebration",
    monthsBefore: 0,
    tasks: [
      { title: "Confirm arrival times with all vendors" },
      { title: "Pack outfits and accessories per event" },
      { title: "Distribute day-of timeline to family members" },
      { title: "Ensure all Islamic paperwork is ready" },
      { title: "Confirm transportation arrangements" },
      { title: "Prepare emergency kit (sewing kit, safety pins, etc.)" },
    ],
  },
];
