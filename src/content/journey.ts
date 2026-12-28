export const journey = [
  {
    name: "Discover", heading: "Start with a question.",
    description: "Share your idea, interests and academic requirements. Together, we identify the problem your project needs to solve.",
    example: "What happens if two people book the same room?", outcome: "Problem identification.",
    inputs: ["Request A", "Request B"], target: "One room", note: "Same time slot?",
  },
  {
    name: "Define", heading: "Turn the question into a plan.",
    description: "Establish the project requirements, scope, technology and rules before development begins.",
    example: "Only one reservation is allowed for each room and time slot.", outcome: "Requirements and constraints.",
    inputs: ["Room", "Time slot"], target: "One booking", note: "Reservation rule",
  },
  {
    name: "Develop", heading: "Build the working solution.",
    description: "Transform the approved concept into functional software using suitable technologies and a structured implementation approach.",
    example: "Booking interface → validation logic → reservation record.", outcome: "Functional software.",
    inputs: ["Interface", "Validation"], target: "Reservation", note: "Stored record",
  },
  {
    name: "Understand", heading: "Understand what happens underneath.",
    description: "Explore the code, architecture, workflow and technical documentation so you can explain how your project works.",
    example: "Booking request → validate availability → store reservation → return confirmation.", outcome: "Technical understanding.",
    inputs: ["Validate", "Store"], target: "Confirmation", note: "Response to student",
  },
  {
    name: "Deliver", heading: "Demonstrate with confidence.",
    description: "Prepare to present your project, explain its technical decisions and demonstrate its behavior during the final review or viva.",
    example: "One successful booking and one rejected conflicting request.", outcome: "Demo and viva readiness.",
    inputs: ["First request", "Second request"], target: "Demo results", note: "Booked / conflict",
  },
] as const;

export type JourneyPhase = (typeof journey)[number];
