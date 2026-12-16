import { describe, expect, it } from "vitest";
import { baaSummary } from "./baa-status";

describe("BAA status", () => {
  const v = { handlesPhi: true, active: true, hasBaa: true };

  it("classifies vendors that handle patient data and ignores the rest", () => {
    const s = baaSummary(
      [
        { ...v, id: "1", name: "Current", baaExpiresOn: "2027-12-31" },
        { ...v, id: "2", name: "No expiry", baaExpiresOn: null },
        { ...v, id: "3", name: "Expiring", baaExpiresOn: "2026-12-01" },
        { ...v, id: "4", name: "Expired", baaExpiresOn: "2026-10-01" },
        { ...v, id: "5", name: "Missing", hasBaa: false, baaExpiresOn: null },
        { ...v, id: "6", name: "Inactive", active: false, hasBaa: false, baaExpiresOn: null },
        { ...v, id: "7", name: "No PHI", handlesPhi: false, hasBaa: false, baaExpiresOn: null },
      ],
      "2026-11-01",
    );
    expect([s.total, s.current, s.expiring, s.expired, s.missing]).toEqual([5, 2, 1, 1, 1]);
    expect(s.needsAction.map((n) => n.state)).toEqual(["expiring", "expired", "missing"]);
  });
});
