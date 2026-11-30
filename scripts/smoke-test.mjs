// Dependency-free smoke test for the BUTS planning data.
//
// Validates the static data in src/data/butsData.js that every section of
// the site renders from: hero metrics, corridors, architecture layers,
// budget/revenue totals, roadmap phases, and the joint team roster.
// Run with: `npm test`  (no test runner or network access needed.)
//
// The budget/revenue assertions encode the figures the Economics section
// displays, so a future data edit that breaks the displayed totals fails
// here first — including the headline rule that Year 3, not Year 2, is the
// first cash-flow-positive year (Y1 net -294.6 Cr, Y2 net -11.6 Cr,
// Y3 net +448.1 Cr).

import assert from "node:assert/strict";
import {
  ARCHITECTURE_LAYERS,
  BUDGET_SUMMARY,
  CORRIDORS,
  HERO_METRICS,
  JOINT_TEAM,
  REVENUE_STREAMS,
  ROADMAP_PHASES,
} from "../src/data/butsData.js";

let checks = 0;
function check(condition, message) {
  checks += 1;
  assert.ok(condition, message);
}

// Sums must match to within 0.05 Cr (one-decimal rounding in the data).
function approx(actual, expected, label) {
  check(
    Math.abs(actual - expected) <= 0.05,
    `${label}: expected ${expected}, got ${actual}`,
  );
}

const sum = (rows, key) => rows.reduce((acc, row) => acc + row[key], 0);

// --- Hero metrics -------------------------------------------------------
check(HERO_METRICS.length === 3, `expected 3 hero metrics, got ${HERO_METRICS.length}`);
for (const metric of HERO_METRICS) {
  check(metric.label && metric.value && metric.color, `hero metric missing fields: ${JSON.stringify(metric)}`);
}

// --- Corridors ----------------------------------------------------------
check(CORRIDORS.length === 5, `expected 5 corridors, got ${CORRIDORS.length}`);
check(new Set(CORRIDORS.map((c) => c.id)).size === CORRIDORS.length, "corridor ids must be unique");
for (const corridor of CORRIDORS) {
  check(corridor.name && corridor.code && corridor.severity, `corridor missing fields: ${corridor.id}`);
  check(Array.isArray(corridor.sensors) && corridor.sensors.length > 0, `corridor ${corridor.id} has no sensors listed`);
  check(corridor.kpis.length === 3, `corridor ${corridor.id} should have 3 before/after KPIs`);
  for (const kpi of corridor.kpis) {
    check(kpi.label && kpi.before !== undefined && kpi.after !== undefined, `corridor ${corridor.id} KPI missing fields`);
  }
}

// --- Architecture layers -------------------------------------------------
check(ARCHITECTURE_LAYERS.length === 9, `expected 9 architecture layers, got ${ARCHITECTURE_LAYERS.length}`);
check(
  ARCHITECTURE_LAYERS.map((l) => l.id).join(",") === "L1,L2,L3,L4,L5,L6,L7,L8,L9",
  `architecture layer ids must be L1..L9 in order, got ${ARCHITECTURE_LAYERS.map((l) => l.id).join(",")}`,
);
for (const layer of ARCHITECTURE_LAYERS) {
  check(layer.stack.length > 0 && layer.sweSpec && layer.deptRule, `layer ${layer.id} missing spec fields`);
}

// --- Budget: each row's years must add up to its stated total -----------
// Verified figures (₹ Cr): rows total 151.9 / 292.0 / 254.0 / 452.1.
check(BUDGET_SUMMARY.length === 4, `expected 4 budget rows, got ${BUDGET_SUMMARY.length}`);
for (const row of BUDGET_SUMMARY) {
  approx(row.y1 + row.y2 + row.y3, row.total, `budget row "${row.category}" years vs total`);
}
approx(sum(BUDGET_SUMMARY, "y1"), 440.0, "Year 1 capex");
approx(sum(BUDGET_SUMMARY, "y2"), 380.0, "Year 2 capex");
approx(sum(BUDGET_SUMMARY, "y3"), 330.0, "Year 3 capex");
approx(sum(BUDGET_SUMMARY, "total"), 1150.0, "3-year capex total");

// --- Revenue: 8 streams, yearly totals, first cash-flow-positive year ---
check(REVENUE_STREAMS.length === 8, `expected 8 revenue streams, got ${REVENUE_STREAMS.length}`);
const revenue = { y1: sum(REVENUE_STREAMS, "y1"), y2: sum(REVENUE_STREAMS, "y2"), y3: sum(REVENUE_STREAMS, "y3") };
approx(revenue.y1, 145.4, "Year 1 revenue");
approx(revenue.y2, 368.4, "Year 2 revenue");
approx(revenue.y3, 778.1, "Year 3 revenue");
approx(revenue.y1 + revenue.y2 + revenue.y3, 1291.9, "3-year revenue total");

const net = {
  y1: revenue.y1 - sum(BUDGET_SUMMARY, "y1"),
  y2: revenue.y2 - sum(BUDGET_SUMMARY, "y2"),
  y3: revenue.y3 - sum(BUDGET_SUMMARY, "y3"),
};
check(net.y1 < 0, `Year 1 net should be negative, got ${net.y1}`);
check(net.y2 < 0, `Year 2 net should be negative (Y2 revenue 368.4 < capex 380.0), got ${net.y2}`);
check(net.y3 > 0, `Year 3 net should be positive, got ${net.y3}`);

// --- Roadmap and team ----------------------------------------------------
check(ROADMAP_PHASES.length === 4, `expected 4 roadmap phases, got ${ROADMAP_PHASES.length}`);
for (const phase of ROADMAP_PHASES) {
  check(phase.items.length > 0, `roadmap phase ${phase.phase} has no items`);
}
check(JOINT_TEAM.length === 5, `expected 5 team groups, got ${JOINT_TEAM.length}`);
const headcount = JOINT_TEAM.reduce((acc, group) => acc + Number(group.count), 0);
check(headcount === 48, `joint team headcount should be 48, got ${headcount}`);

console.log(`SMOKE TEST PASSED (${checks} checks)`);
console.log(`  Capex: Y1 440.0 / Y2 380.0 / Y3 330.0 Cr (3-yr 1150.0 Cr)`);
console.log(`  Revenue: Y1 145.4 / Y2 368.4 / Y3 778.1 Cr (3-yr 1291.9 Cr)`);
console.log(`  Net: Y1 ${net.y1.toFixed(1)} / Y2 ${net.y2.toFixed(1)} / Y3 +${net.y3.toFixed(1)} Cr — first cash-flow-positive year: Y3`);
