import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  PROPERTIES,
  buildAmortisationSchedule,
  calculateMortgageBreakdown,
  getCityStats,
  getSimilarProperties,
} from "../lib/properties.js";
import { isValidEmail, validateContactForm, validateNewsletterEmail } from "../lib/forms.js";

describe("getSimilarProperties", () => {
  it("returns other homes, same city first, excluding itself", () => {
    const property = PROPERTIES[0];
    const similar = getSimilarProperties(property, 3);
    assert.equal(similar.length, 3);
    assert.ok(similar.every((candidate) => candidate.id !== property.id));
    assert.equal(similar[0].city, property.city);
  });

  it("handles a missing property", () => {
    assert.deepEqual(getSimilarProperties(null), []);
  });
});

describe("getCityStats", () => {
  it("aggregates count and averages for a city", () => {
    const stats = getCityStats("Stockholm");
    const homes = PROPERTIES.filter((p) => p.city === "Stockholm");
    assert.equal(stats.count, homes.length);
    assert.equal(stats.lowestPrice, Math.min(...homes.map((p) => p.price)));
    assert.ok(stats.averagePrice > 0);
    assert.ok(stats.averagePricePerSqm > 0);
  });

  it("returns zeros for an unknown city", () => {
    assert.deepEqual(getCityStats("Kiruna"), {
      city: "Kiruna",
      count: 0,
      averagePrice: 0,
      averagePricePerSqm: 0,
      lowestPrice: 0,
    });
  });
});

describe("calculateMortgageBreakdown", () => {
  it("splits price into down payment and loan", () => {
    const result = calculateMortgageBreakdown({
      price: 4000000,
      downPaymentPercent: 15,
      annualInterestRate: 3.5,
      years: 25,
      monthlyFee: 3000,
    });
    assert.equal(result.downPayment, 600000);
    assert.equal(result.loanAmount, 3400000);
    assert.ok(result.monthlyPayment > 0);
    assert.equal(result.totalMonthlyCost, result.monthlyPayment + 3000);
    assert.ok(result.firstMonthInterest > 0);
    assert.ok(result.firstMonthAmortisation > 0);
    assert.ok(result.totalInterest > 0);
  });

  it("returns zeros for invalid price", () => {
    const result = calculateMortgageBreakdown({ price: 0 });
    assert.equal(result.loanAmount, 0);
    assert.equal(result.monthlyPayment, 0);
  });

  it("clamps an excessive down-payment percent", () => {
    const result = calculateMortgageBreakdown({ price: 1000000, downPaymentPercent: 150 });
    assert.equal(result.downPayment, 1000000);
    assert.equal(result.loanAmount, 0);
  });
});

describe("buildAmortisationSchedule", () => {
  it("amortises the loan to zero over the term", () => {
    const schedule = buildAmortisationSchedule({
      loanAmount: 1200000,
      annualInterestRate: 0,
      years: 10,
    });
    assert.equal(schedule.length, 10);
    assert.equal(schedule[0].principalPaid, 120000);
    assert.equal(schedule[0].interestPaid, 0);
    assert.equal(schedule[9].remainingBalance, 0);
  });

  it("charges more interest in early years than later years", () => {
    const schedule = buildAmortisationSchedule({
      loanAmount: 3000000,
      annualInterestRate: 4,
      years: 25,
    });
    assert.ok(schedule[0].interestPaid > schedule[20].interestPaid);
    assert.ok(schedule[0].principalPaid < schedule[20].principalPaid);
  });

  it("returns an empty schedule for invalid input", () => {
    assert.deepEqual(buildAmortisationSchedule({ loanAmount: 0, years: 25 }), []);
    assert.deepEqual(buildAmortisationSchedule({ loanAmount: 1000, years: 0 }), []);
  });
});

describe("form validation", () => {
  it("accepts a complete contact form", () => {
    const errors = validateContactForm({
      name: "Maja Lind",
      email: "maja@example.se",
      phone: "+46 70 123 45 67",
      topic: "Buying a home",
      message: "We are looking for a two-bedroom home in Malmö.",
    });
    assert.deepEqual(errors, {});
  });

  it("flags missing and invalid fields", () => {
    const errors = validateContactForm({
      name: "",
      email: "not-an-email",
      phone: "call me maybe",
      topic: "",
      message: "Hi",
    });
    assert.ok(errors.name);
    assert.ok(errors.email);
    assert.ok(errors.phone);
    assert.ok(errors.topic);
    assert.ok(errors.message);
  });

  it("allows an empty optional phone and no topic for agent enquiries", () => {
    const errors = validateContactForm(
      { name: "Omar", email: "omar@example.com", message: "Is this home still available?" },
      { requireTopic: false },
    );
    assert.deepEqual(errors, {});
  });

  it("validates newsletter emails", () => {
    assert.deepEqual(validateNewsletterEmail("a@b.se"), {});
    assert.ok(validateNewsletterEmail("").email);
    assert.ok(validateNewsletterEmail("a@b").email);
    assert.equal(isValidEmail("first.last+tag@example.co.uk"), true);
    assert.equal(isValidEmail("missing-at.example.com"), false);
  });
});
