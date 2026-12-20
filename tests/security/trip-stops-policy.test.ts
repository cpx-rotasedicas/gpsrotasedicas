import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

test("trip stops can only be read through a visible parent trip", () => {
  const sql = readFileSync(
    new URL("../../drizzle/migrations/0006_restrict_trip_stops_read.sql", import.meta.url),
    "utf8",
  );

  expect(sql).toMatch(/DROP POLICY IF EXISTS stops_select_all/i);
  expect(sql).toMatch(/FOR SELECT TO anon, authenticated/i);
  expect(sql).toMatch(/USING\s*\(EXISTS\s*\(\s*SELECT 1 FROM public\.trips t WHERE t\.id = trip_stops\.trip_id\s*\)\s*\)/i);
  expect(sql).not.toMatch(/USING\s*\(true\)/i);
  expect(sql).not.toMatch(/SECURITY DEFINER|FOR ALL|FOR INSERT|FOR UPDATE|FOR DELETE/i);
});