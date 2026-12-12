/**
 * Pure form-validation helpers shared by the contact, agent-enquiry and
 * newsletter forms, and covered by unit tests. Each validator returns an
 * object of field -> error message; an empty object means "valid".
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Loose international phone check: digits, spaces, +, -, parentheses.
const PHONE_PATTERN = /^[+()\-.\s\d]{7,20}$/;

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(String(value ?? "").trim());
}

export function validateNewsletterEmail(value) {
  const email = String(value ?? "").trim();
  if (!email) return { email: "Please enter your email address." };
  if (!isValidEmail(email)) return { email: "That email address does not look complete." };
  return {};
}

/**
 * Validate the contact / agent-enquiry form.
 * `requireTopic` is true on the general contact page and false for the
 * per-property agent form (where the property itself is the topic).
 */
export function validateContactForm(values = {}, { requireTopic = true } = {}) {
  const errors = {};
  const name = String(values.name ?? "").trim();
  const email = String(values.email ?? "").trim();
  const phone = String(values.phone ?? "").trim();
  const topic = String(values.topic ?? "").trim();
  const message = String(values.message ?? "").trim();

  if (name.length < 2) errors.name = "Please tell us your name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!isValidEmail(email)) errors.email = "That email address does not look complete.";
  if (phone && !PHONE_PATTERN.test(phone)) {
    errors.phone = "That phone number contains characters we cannot use.";
  }
  if (requireTopic && !topic) errors.topic = "Please choose what your message is about.";
  if (message.length < 10) {
    errors.message = "Please write a little more (at least 10 characters) so we can help.";
  }
  return errors;
}
