export type StudioRoom = "02" | "04";

const occupied: Record<StudioRoom, readonly number[]> = { "02": [1, 3, 7, 8, 11, 12], "04": [0, 5, 6, 7, 13] };

export const studioBookingFixture = {
  days: ["Tue 19", "Wed 20", "Thu 21"],
  hours: ["09:00", "11:00", "14:00", "15:00", "16:00"],
  occupied,
} as const;
