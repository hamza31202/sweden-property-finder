"use client";

import { useMemo, useState } from "react";
import { calculateMonthlyPayment, formatPriceSEK } from "@/lib/properties";

/**
 * Mortgage estimate calculator for a property detail page.
 *
 * Swedish buyers typically put down at least 15% (the mortgage cap is 85%
 * of the price), so the down-payment slider starts at 15%. The monthly
 * figure is a simple annuity estimate — interest plus repayment — and is
 * labelled as an estimate, not financial advice.
 */
export default function MortgageCalculator({ price, monthlyFee = 0 }) {
  const [downPaymentPercent, setDownPaymentPercent] = useState(15);
  const [interestRate, setInterestRate] = useState(3.5);
  const [years, setYears] = useState(25);

  const { downPayment, loanAmount, monthlyPayment, totalMonthlyCost } = useMemo(() => {
    const down = Math.round((price * downPaymentPercent) / 100);
    const loan = price - down;
    const monthly = calculateMonthlyPayment({
      loanAmount: loan,
      annualInterestRate: interestRate,
      years,
    });
    return {
      downPayment: down,
      loanAmount: loan,
      monthlyPayment: monthly,
      totalMonthlyCost: monthly + monthlyFee,
    };
  }, [price, downPaymentPercent, interestRate, years, monthlyFee]);

  return (
    <section className="calculator" aria-labelledby="calculator-heading">
      <h2 id="calculator-heading">Monthly cost estimate</h2>
      <p className="calculator-intro">
        Estimate your mortgage for this home. Adjust the down payment, interest
        rate and loan term to see how the monthly cost changes.
      </p>

      <div className="calculator-fields">
        <div className="field">
          <label htmlFor="calc-down-payment">
            Down payment: {downPaymentPercent}% ({formatPriceSEK(downPayment)})
          </label>
          <input
            id="calc-down-payment"
            type="range"
            min="15"
            max="60"
            step="1"
            value={downPaymentPercent}
            onChange={(event) => setDownPaymentPercent(Number(event.target.value))}
          />
        </div>

        <div className="field">
          <label htmlFor="calc-interest">Interest rate (% per year)</label>
          <input
            id="calc-interest"
            type="number"
            min="0"
            max="15"
            step="0.1"
            value={interestRate}
            onChange={(event) => setInterestRate(Number(event.target.value))}
          />
        </div>

        <div className="field">
          <label htmlFor="calc-years">Loan term (years)</label>
          <input
            id="calc-years"
            type="number"
            min="5"
            max="40"
            step="1"
            value={years}
            onChange={(event) => setYears(Number(event.target.value))}
          />
        </div>
      </div>

      <dl className="calculator-results">
        <div>
          <dt>Loan amount</dt>
          <dd>{formatPriceSEK(loanAmount)}</dd>
        </div>
        <div>
          <dt>Mortgage per month</dt>
          <dd>{formatPriceSEK(monthlyPayment)}</dd>
        </div>
        {monthlyFee > 0 ? (
          <div>
            <dt>Housing association fee</dt>
            <dd>{formatPriceSEK(monthlyFee)}/month</dd>
          </div>
        ) : null}
        <div className="calculator-total">
          <dt>Estimated total per month</dt>
          <dd aria-live="polite">{formatPriceSEK(totalMonthlyCost)}</dd>
        </div>
      </dl>

      <p className="calculator-note">
        Estimate only, based on a standard amortising loan. It does not include
        insurance, utilities or tax effects, and it is not financial advice.
      </p>
    </section>
  );
}
