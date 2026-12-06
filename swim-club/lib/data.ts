// Demo catalogue for the club. No database yet: this file is the source of truth.
import type { IconName } from "@/components/Icon";

export type SeasonId = "winter" | "spring" | "summer";
export type PeriodId = "weekdays" | "weekends";
export type ShiftId = "morning" | "afternoon" | "evening";
export type GroupId = "starfish" | "dolphins" | "sharks";

export interface Season {
  id: SeasonId;
  name: string;
  eyebrow: string;
  dates: string;
  price: number; // KWD per child for the season
  open: boolean;
  opensNote?: string;
  icon: IconName;
  tint: string;
  ink: string;
}

export const SEASONS: Season[] = [
  {
    id: "winter",
    name: "Winter Season",
    eyebrow: "Open now · Heated pool",
    dates: "4 Jan – 26 Mar",
    price: 45,
    open: true,
    icon: "snow",
    tint: "var(--winter-soft)",
    ink: "var(--teal-deep)",
  },
  {
    id: "spring",
    name: "Spring Season",
    eyebrow: "Open now · Outdoor pool",
    dates: "5 Apr – 25 Jun",
    price: 40,
    open: true,
    icon: "flower",
    tint: "var(--spring-soft)",
    ink: "var(--ok)",
  },
  {
    id: "summer",
    name: "Summer Intensive",
    eyebrow: "Coming soon",
    dates: "1 Jul – 20 Aug",
    price: 60,
    open: false,
    opensNote: "Registration opens 1 May",
    icon: "sun",
    tint: "var(--closed-soft)",
    ink: "var(--muted)",
  },
];

export interface Period {
  id: PeriodId;
  label: string;
  days: string;
  perWeek: number;
}

export const PERIODS: Period[] = [
  { id: "weekdays", label: "Weekdays", days: "Sun · Tue · Thu", perWeek: 3 },
  { id: "weekends", label: "Weekends", days: "Fri · Sat", perWeek: 2 },
];

export interface Shift {
  id: ShiftId;
  label: string;
  time: string;
  icon: IconName;
  tint: string;
  ink: string;
}

export const SHIFTS: Shift[] = [
  { id: "morning", label: "Morning", time: "9:00 – 9:45 AM", icon: "sunrise", tint: "var(--morning-soft)", ink: "var(--morning)" },
  { id: "afternoon", label: "Afternoon", time: "4:00 – 4:45 PM", icon: "sun", tint: "var(--afternoon-soft)", ink: "var(--afternoon)" },
  { id: "evening", label: "Evening", time: "6:00 – 6:45 PM", icon: "moon", tint: "var(--idea-soft)", ink: "var(--idea)" },
];

export interface Group {
  id: GroupId;
  name: string;
  ages: string;
  goal: number;
  goalUnit: string;
}

export const GROUPS: Group[] = [
  { id: "starfish", name: "Starfish", ages: "3–5", goal: 5, goalUnit: "m float" },
  { id: "dolphins", name: "Dolphins", ages: "6–9", goal: 25, goalUnit: "m swim" },
  { id: "sharks", name: "Sharks", ages: "10–14", goal: 100, goalUnit: "m laps" },
];

type Spots = Record<PeriodId, Record<ShiftId, Record<GroupId, number>>>;

// Spots left per season → period → shift → group. 0 = full.
const SPOTS: Partial<Record<SeasonId, Spots>> = {
  winter: {
    weekdays: {
      morning: { starfish: 4, dolphins: 0, sharks: 3 },
      afternoon: { starfish: 6, dolphins: 3, sharks: 2 },
      evening: { starfish: 2, dolphins: 5, sharks: 0 },
    },
    weekends: {
      morning: { starfish: 1, dolphins: 4, sharks: 6 },
      afternoon: { starfish: 0, dolphins: 2, sharks: 5 },
      evening: { starfish: 3, dolphins: 6, sharks: 4 },
    },
  },
  spring: {
    weekdays: {
      morning: { starfish: 6, dolphins: 5, sharks: 4 },
      afternoon: { starfish: 5, dolphins: 0, sharks: 3 },
      evening: { starfish: 4, dolphins: 6, sharks: 6 },
    },
    weekends: {
      morning: { starfish: 3, dolphins: 2, sharks: 0 },
      afternoon: { starfish: 6, dolphins: 4, sharks: 5 },
      evening: { starfish: 5, dolphins: 5, sharks: 5 },
    },
  },
};

export function spotsLeft(season: SeasonId, period: PeriodId, shift: ShiftId, group: GroupId): number {
  return SPOTS[season]?.[period]?.[shift]?.[group] ?? 0;
}

export const seasonById = (id?: SeasonId) => SEASONS.find((s) => s.id === id);
export const periodById = (id?: PeriodId) => PERIODS.find((p) => p.id === id);
export const shiftById = (id?: ShiftId) => SHIFTS.find((s) => s.id === id);
export const groupById = (id?: GroupId) => GROUPS.find((g) => g.id === id);

export const MAX_CHILDREN = 6;
