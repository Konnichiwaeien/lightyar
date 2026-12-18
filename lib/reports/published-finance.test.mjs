import test from "node:test";
import assert from "node:assert/strict";
import { publishedFinance } from "./published-finance.ts";

test("нет финансового отчёта — нет итогов", () => {
  assert.equal(publishedFinance([{year:2026}]),undefined);
});

test("суммы в копейках, последний остаток и отсутствие пропущенных статей", () => {
  const { years, totals } = publishedFinance([
    {year:2026},
    {year:2025, financialSummary:{currency:"RUB",income:10.1,targetExpenses:0,closingBalance:3}},
    {year:2023, financialSummary:{currency:"RUB",income:1.2,targetExpenses:0,bankFees:1,closingBalance:1}},
  ]);
  assert.deepEqual(years,[2023,2025]);
  assert.equal(totals.income,11.3);
  assert.equal(totals.closingBalance,3);
  assert.equal(totals.targetExpenses,0);
  assert.equal(totals.bankFees,undefined);
});
