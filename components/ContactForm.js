"use client";

import { useId, useRef, useState } from "react";
import { validateContactForm } from "@/lib/forms";

const TOPICS = [
  "Buying a home",
  "Selling my home",
  "Valuation",
  "Mortgage advice",
  "Moving to Sweden",
  "Something else",
];

/**
 * Contact / agent-enquiry form with inline validation. Demo only: on success
 * it shows a confirmation and honestly states nothing was sent.
 *
 * Props:
 *  - variant "contact": includes a topic select.
 *  - variant "agent": per-property enquiry; pass `propertyTitle`.
 */
export default function ContactForm({ variant = "contact", propertyTitle = "" }) {
  const uid = useId();
  const formRef = useRef(null);
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    topic: "",
    message: propertyTitle
      ? `Hi, I would like to know more about "${propertyTitle}" and book a viewing.`
      : "",
  });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const requireTopic = variant === "contact";

  function update(field) {
    return (event) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };
  }

  function onSubmit(event) {
    event.preventDefault();
    const nextErrors = validateContactForm(values, { requireTopic });
    setErrors(nextErrors);
    const firstErrorField = Object.keys(nextErrors)[0];
    if (firstErrorField) {
      formRef.current
        ?.querySelector(`[name="${firstErrorField}"]`)
        ?.focus();
      return;
    }
    setDone(true);
  }

  if (done) {
    return (
      <div className="form-success form-success--box" role="status">
        <h3>✓ Thank you, {values.name.trim().split(" ")[0]}!</h3>
        <p>
          {variant === "agent"
            ? "Your viewing request is ready. In a live version, the agent would reply within one working day."
            : "Your message is ready. In a live version, we would reply within one working day."}{" "}
          (Demo: nothing was sent or stored.)
        </p>
        <button
          type="button"
          className="button button--ghost"
          onClick={() => {
            setDone(false);
            setValues({ name: "", email: "", phone: "", topic: "", message: "" });
          }}
        >
          Write another message
        </button>
      </div>
    );
  }

  function fieldProps(field) {
    return {
      id: `${uid}-${field}`,
      name: field,
      value: values[field],
      onChange: update(field),
      "aria-invalid": errors[field] ? "true" : undefined,
      "aria-describedby": errors[field] ? `${uid}-${field}-error` : undefined,
    };
  }

  function errorFor(field) {
    return errors[field] ? (
      <p id={`${uid}-${field}-error`} className="field-error" role="alert">
        {errors[field]}
      </p>
    ) : null;
  }

  return (
    <form ref={formRef} className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor={`${uid}-name`}>Your name *</label>
          <input type="text" autoComplete="name" placeholder="Maja Lind" {...fieldProps("name")} />
          {errorFor("name")}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-email`}>Email *</label>
          <input type="email" autoComplete="email" placeholder="you@example.se" {...fieldProps("email")} />
          {errorFor("email")}
        </div>
        <div className="field">
          <label htmlFor={`${uid}-phone`}>Phone (optional)</label>
          <input type="tel" autoComplete="tel" placeholder="+46 70 123 45 67" {...fieldProps("phone")} />
          {errorFor("phone")}
        </div>
        {requireTopic ? (
          <div className="field">
            <label htmlFor={`${uid}-topic`}>What is this about? *</label>
            <select {...fieldProps("topic")}>
              <option value="">Choose a topic…</option>
              {TOPICS.map((topic) => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>
            {errorFor("topic")}
          </div>
        ) : null}
        <div className="field field--full">
          <label htmlFor={`${uid}-message`}>Message *</label>
          <textarea rows={5} placeholder="Tell us what you are looking for…" {...fieldProps("message")} />
          {errorFor("message")}
        </div>
      </div>
      <button type="submit" className="button button--accent button--large">
        {variant === "agent" ? "Request a viewing" : "Send message"}
      </button>
      <p className="form-note">Demo form — messages are validated in your browser and never sent.</p>
    </form>
  );
}
