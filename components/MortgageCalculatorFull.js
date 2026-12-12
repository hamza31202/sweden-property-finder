"use client";

import { useMemo, useState } from "react";
import {
  buildAmortisationSchedule,
  calculateMortgageBreakdown,
  formatNumber,
  formatPriceSEK,
} from "@/lib/properties";

/**
 * Standalone mortgage calculator: price, down payment, interest, term and
 * housing-association fee -> monthly breakdown, affordability ratio and a
 * year-by-year amortisation chart/table. All maths lives in lib/properties
 * and is unit-tested; this component only renders it.
 */
export default function MortgageCalculatorFull() {
  const [price, setPrice] = useState(4500000);
  const [downPaymentPercent, setDownPaymentPercent] = useState(15);
  const [interestRate, setInterestRate] = useState(3.5);
  const [years, setYears] = useState(25);
  const [monthlyFee, setMonthlyFee] = useState(3500);
  const [grossIncome, setGrossIncome] = useState(55000);

  const breakdown = useMemo(
    () =>
      calculateMortgageBreakdown({
        price,
        downPaymentPercent,
        annualInterestRate: interestRate,
        years,
        monthlyFee,
      }),
    [price, downPaymentPercent, interestRate, years, monthlyFee],
  );

  const schedule = useMemo(
    () =>
      buildAmortisationSchedule({
        loanAmount: breakdown.loanAmount,
        annualInterestRate: interestRate,
        years,
      }),
    [breakdown.loanAmount, interestRate, years],
  );

  const incomeRatio =
    grossIncome > 0 ? (breakdown.totalMonthlyCost / grossIncome) * 100 : 0;
  const maxYearly = Math.max(
    1,
    ...schedule.map((row) => row.interestPaid + row.principalPaid),
  );
  // Show every year in the table but sample bars for long terms.
  const chartRows = schedule.filter(
    (_, index) => schedule.length <= 15 || index % 2 === 0 || index === schedule.length - 1,
  );

  return (
    <div className="mortgage-full">
      <form
        className="calculator calculator--full"
        aria-labelledby="mortgage-form-heading"
        onSubmit={(event) => event.preventDefault()}
      >
        <h2 id="mortgage-form-heading">Your numbers</h2>
        <div className="calculator-fields calculator-fields--grid">
          <div className="field">
            <label htmlFor="full-price">Home price (SEK)</label>
            <input
              id="full-price"
              type="number"
              min="0"
              step="50000"
              value={price}
              onChange={(event) => setPrice(Number(event.target.value))}
            />
          </div>
          <div className="field">
            <label htmlFor="full-down">
              Down payment: {downPaymentPercent}% ({formatPriceSEK(breakdown.downPayment)})
            </label>
            <input
              id="full-down"
              type="range"
              min="15"
              max="70"
              step="1"
              value={downPaymentPercent}
              onChange={(event) => setDownPaymentPercent(Number(event.target.value))}
            />
            <p className="field-hint">Swedish mortgage cap: at least 15% down.</p>
          </div>
          <div className="field">
            <label htmlFor="full-rate">Interest rate (% per year)</label>
            <input
              id="full-rate"
              type="number"
              min="0"
              max="15"
              step="0.1"
              value={interestRate}
              onChange={(event) => setInterestRate(Number(event.target.value))}
            />
          </div>
          <div className="field">
            <label htmlFor="full-years">Loan term (years)</label>
            <input
              id="full-years"
              type="number"
              min="5"
              max="40"
              step="1"
              value={years}
              onChange={(event) => setYears(Number(event.target.value))}
            />
          </div>
          <div className="field">
            <label htmlFor="full-fee">Monthly association fee (SEK)</label>
            <input
              id="full-fee"
              type="number"
              min="0"
              step="100"
              value={monthlyFee}
              onChange={(event) => setMonthlyFee(Number(event.target.value))}
            />
            <p className="field-hint">The avgift for bostadsrätt; 0 for most houses.</p>
          </div>
          <div className="field">
            <label htmlFor="full-income">Gross monthly income (SEK, optional)</label>
            <input
              id="full-income"
              type="number"
              min="0"
              step="1000"
              value={grossIncome}
              onChange={(event) => setGrossIncome(Number(event.target.value))}
            />
            <p className="field-hint">Used only for the affordability check below.</p>
          </div>
        </div>

        <dl className="calculator-results">
          <div>
            <dt>Down payment</dt>
            <dd>{formatPriceSEK(breakdown.downPayment)}</dd>
          </div>
          <div>
            <dt>Loan amount</dt>
            <dd>{formatPriceSEK(breakdown.loanAmount)}</dd>
          </div>
          <div>
            <dt>Mortgage per month</dt>
            <dd>{formatPriceSEK(breakdown.monthlyPayment)}</dd>
          </div>
          <div>
            <dt>— of which interest (first month)</dt>
            <dd>{formatPriceSEK(breakdown.firstMonthInterest)}</dd>
          </div>
          <div>
            <dt>— of which amortisation (first month)</dt>
            <dd>{formatPriceSEK(breakdown.firstMonthAmortisation)}</dd>
          </div>
          <div>
            <dt>Association fee</dt>
            <dd>{formatPriceSEK(breakdown.monthlyFee)}/month</dd>
          </div>
          <div className="calculator-total">
            <dt>Estimated total per month</dt>
            <dd aria-live="polite">{formatPriceSEK(breakdown.totalMonthlyCost)}</dd>
          </div>
          <div>
            <dt>Total interest over {years} years</dt>
            <dd>{formatPriceSEK(breakdown.totalInterest)}</dd>
          </div>
        </dl>

        <p className="calculator-note">
          Estimate based on a standard amortising loan at a fixed rate. It
          excludes insurance, utilities, property tax/fee and tax effects, and
          it is not financial advice.
        </p>
      </form>

      <section className="mortgage-insights" aria-labelledby="affordability-heading">
        <h2 id="affordability-heading">Affordability check</h2>
        {grossIncome > 0 ? (
          <>
            <p>
              Your estimated housing cost is{" "}
              <strong>{incomeRatio.toFixed(0)}% of gross monthly income</strong> (
              {formatPriceSEK(breakdown.totalMonthlyCost)} of {formatPriceSEK(grossIncome)}).
            </p>
            <div
              className="ratio-bar"
              role="img"
              aria-label={`Housing cost is ${incomeRatio.toFixed(0)} percent of gross income`}
            >
              <span
                className={`ratio-bar-fill${incomeRatio > 35 ? " is-high" : ""}`}
                style={{ width: `${Math.min(100, incomeRatio)}%` }}
              />
            </div>
            <p className="field-hint">
              A common rule of thumb is to keep housing costs under roughly
              30% of gross income. Swedish banks also stress-test your budget
              at a higher interest rate than you actually pay.
            </p>
          </>
        ) : (
          <p>Add your gross monthly income to see housing cost as a share of income.</p>
        )}

        <h2>Amortisation over time</h2>
        <p>
          Early payments are mostly interest; later payments mostly repay the
          loan. Bars show each sampled year split into interest (light) and
          amortisation (dark).
        </p>
        <ul className="amort-chart" aria-label="Yearly interest and amortisation chart">
          {chartRows.map((row) => {
            const total = row.interestPaid + row.principalPaid;
            return (
              <li key={row.year}>
                <span className="amort-year">Y{row.year}</span>
                <span className="amort-track">
                  <span
                    className="amort-bar amort-bar--principal"
                    style={{ width: `${(row.principalPaid / maxYearly) * 100}%` }}
                  />
                  <span
                    className="amort-bar amort-bar--interest"
                    style={{ width: `${(row.interestPaid / maxYearly) * 100}%` }}
                  />
                </span>
                <span className="amort-total">{formatNumber(total)} kr</span>
              </li>
            );
          })}
        </ul>
        <p className="chart-legend">
          <span className="legend-swatch legend-swatch--principal" aria-hidden="true" /> Amortisation
          <span className="legend-swatch legend-swatch--interest" aria-hidden="true" /> Interest
        </p>

        <details className="amort-details">
          <summary>Year-by-year table</summary>
          <div className="table-scroll">
            <table className="data-table">
              <caption className="visually-hidden">
                Interest, amortisation and remaining balance per year
              </caption>
              <thead>
                <tr>
                  <th scope="col">Year</th>
                  <th scope="col">Interest</th>
                  <th scope="col">Amortisation</th>
                  <th scope="col">Balance left</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((row) => (
                  <tr key={row.year}>
                    <th scope="row">{row.year}</th>
                    <td>{formatPriceSEK(row.interestPaid)}</td>
                    <td>{formatPriceSEK(row.principalPaid)}</td>
                    <td>{formatPriceSEK(row.remainingBalance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </section>
    </div>
  );
}
