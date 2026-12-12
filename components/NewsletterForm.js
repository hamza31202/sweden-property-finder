"use client";

import { useId, useState } from "react";
import { validateNewsletterEmail } from "@/lib/forms";

/**
 * Newsletter signup with client-side validation. Demo only: nothing is sent
 * or stored — the success message says so honestly.
 */
export default function NewsletterForm({ variant = "light" }) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    const errors = validateNewsletterEmail(email);
    if (errors.email) {
      setError(errors.email);
      setDone(false);
      return;
    }
    setError("");
    setDone(true);
  }

  if (done) {
    return (
      <p className="form-success" role="status">
        ✓ Thanks — in a live version, new-listing alerts would now be on their way to{" "}
        <strong>{email.trim()}</strong>. (Demo: nothing was sent or stored.)
      </p>
    );
  }

  return (
    <form
      className={`newsletter-form newsletter-form--${variant}`}
      onSubmit={onSubmit}
      noValidate
    >
      <div className="field">
        <label htmlFor={inputId}>Email address</label>
        <div className="newsletter-row">
          <input
            id={inputId}
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.se"
            autoComplete="email"
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? errorId : undefined}
          />
          <button type="submit" className="button button--accent">
            Get alerts
          </button>
        </div>
        {error ? (
          <p id={errorId} className="field-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
