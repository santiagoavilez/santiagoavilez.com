import { test } from "node:test";
import assert from "node:assert/strict";
import { getYearsOfExperience } from "../src/lib/experience.ts";

test("counts completed years from December 2022", () => {
  assert.equal(getYearsOfExperience(new Date("2026-11-30T23:59:59Z")), 3);
  assert.equal(getYearsOfExperience(new Date("2026-12-01T00:00:00Z")), 4);
  assert.equal(getYearsOfExperience(new Date("2027-01-01T00:00:00Z")), 4);
});
