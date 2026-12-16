// Run with Node 22.18+ using node --test tests/finder.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { getLoanEstimate, getLoanMatch } from "../src/utils/loanMatch.ts";
import { monthlyPayment } from "../src/utils/loanMath.ts";

const bands = {
  "under-500": [1, 499],
  "500-2500": [500, 2499],
  "2500-10000": [2500, 10000],
  "over-10000": [10001, Infinity],
};

test("example principal fits the selected band and any quoted amount range", () => {
  for (const purpose of ["emergency", "medical", "car", "bills", "consolidation", "purchase"])
    for (const [amount, [min, max]] of Object.entries(bands))
      for (const timing of ["today", "week", "planned"])
        for (const credit of ["excellent", "good", "fair", "rebuilding"]) {
          const answers = { purpose, amount, timing, credit };
          const estimate = getLoanEstimate(answers);
          const { amountRange } = getLoanMatch(answers);
          assert.ok(estimate.amount >= min && estimate.amount <= max, JSON.stringify(answers));
          if (amountRange.startsWith("$")) {
            const [low, high] = amountRange.replace(/[$,]/g, "").split("–").map(Number);
            assert.ok(estimate.amount >= low && estimate.amount <= high, JSON.stringify(answers));
          }
        }
});

test("interest-free example divides the principal evenly", () => {
  assert.equal(monthlyPayment(300, 0, 6), 50);
});
