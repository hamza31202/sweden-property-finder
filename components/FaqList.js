import { FAQS } from "@/lib/content";

/**
 * FAQ accordion built on native <details>/<summary>: keyboard accessible,
 * works without JavaScript, and screen readers announce expanded state.
 */
export default function FaqList({ items = FAQS }) {
  return (
    <div className="faq-list">
      {items.map((faq) => (
        <details key={faq.question} className="faq-item">
          <summary>{faq.question}</summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
