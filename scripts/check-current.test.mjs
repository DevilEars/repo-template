import { describe, expect, it } from "vitest";
import { assess, expoReleaseDate, javaVersionsIn, latestExpo, latestNodeLts, major } from "./check-current.mjs";

describe("check-current", () => {
  it("reads majors from version strings and ranges", () => {
    expect(major("v26.1.0")).toBe(26);
    expect(major("~58.1.2\n")).toBe(58);
    expect(major("lts/*")).toBeNull();
  });

  it("finds the newest Node LTS and the day it became LTS", () => {
    const index = [
      { version: "v27.0.0", date: "2027-04-20", lts: false },
      { version: "v26.2.0", date: "2026-11-01", lts: "Fermium" },
      { version: "v26.1.0", date: "2026-10-28", lts: "Fermium" },
      { version: "v26.0.0", date: "2026-05-05", lts: false },
      { version: "v24.9.0", date: "2026-10-30", lts: "Krypton" },
    ];
    expect(latestNodeLts(index)).toEqual({ major: 26, since: "2026-10-28" });
  });

  it("takes Expo's latest tag and when that SDK was first published", () => {
    const doc = {
      "dist-tags": { latest: "58.1.3", next: "59.0.0-beta.1" },
      time: { "58.0.0": "2026-10-15T10:00:00Z", "58.1.3": "2026-12-01T00:00:00Z", "59.0.0-beta.1": "2026-12-09T00:00:00Z" },
    };
    expect(latestExpo(doc)).toEqual({ major: 58, firstPublished: "2026-10-15T10:00:00Z" });
  });

  it("reads the stable release date from Expo's changelog page", () => {
    expect(expoReleaseDate("---\ntitle: Expo SDK 57\npublished: June 30, 2026\n---\nToday...")).toBe(new Date("June 30, 2026").toISOString());
    expect(expoReleaseDate("no front matter")).toBeNull();
  });

  it("waits out the grace period before a finding is due", () => {
    const now = Date.parse("2026-12-13");
    expect(assess({ name: "Expo SDK", current: 58, latest: 58, since: null, now }).status).toBe("current");
    expect(assess({ name: "Expo SDK", current: 58, latest: 59, since: "2026-12-05", now }).status).toBe("waiting");
    const due = assess({ name: "Expo SDK", current: 58, latest: 59, since: "2026-11-20", now });
    expect(due.status).toBe("due");
    expect(due.title).toBe("Expo SDK 59 is out (we're on 58)");
  });

  it("reads Java versions from workflow files", () => {
    expect(javaVersionsIn('with: { distribution: temurin, java-version: "25" }\njava-version: 21')).toEqual([25, 21]);
  });
});
