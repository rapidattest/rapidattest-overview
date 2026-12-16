/**
 * Excerpt from RapidAttest, lightly adapted to stand alone.
 * Which vendors that handle patient data have a signed, current Business Associate Agreement?
 * A pure function with no AI and no clock of its own, so every case can be tested.
 */
export interface Vendor {
  id: string;
  name: string;
  active: boolean;
  handlesPhi: boolean;
  hasBaa: boolean;
  baaExpiresOn: string | null;
}

export type BaaState = "current" | "expiring" | "expired" | "missing";

function daysUntil(today: string, date: string): number {
  return Math.round(
    (Date.parse(`${date}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86_400_000,
  );
}

function stateOf(vendor: Vendor, today: string, soonDays: number): BaaState {
  if (!vendor.hasBaa) return "missing";
  if (vendor.baaExpiresOn === null) return "current";
  const days = daysUntil(today, vendor.baaExpiresOn);
  if (days < 0) return "expired";
  return days <= soonDays ? "expiring" : "current";
}

export function baaSummary(vendors: Vendor[], today: string, soonDays = 60) {
  const rows = vendors
    .filter((v) => v.active && v.handlesPhi)
    .map((v) => ({ ...v, state: stateOf(v, today, soonDays) }));
  const count = (s: BaaState) => rows.filter((r) => r.state === s).length;
  return {
    total: rows.length,
    current: count("current"),
    expiring: count("expiring"),
    expired: count("expired"),
    missing: count("missing"),
    needsAction: rows.filter((r) => r.state !== "current"),
  };
}
