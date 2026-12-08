"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { site } from "@/lib/site";

const fieldClass =
  "w-full rounded-md border border-line bg-surface p-2.5 text-ink";
const labelClass = "mb-1 mt-3 block text-sm font-semibold";

/**
 * Opens the visitor's email app with the message filled in, so it works
 * without a backend. To send from the server instead, replace handleSubmit
 * with a fetch() to an API route (app/api/contact/route.ts) that uses an
 * email service such as Resend.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = `Message from ${name} (GCBI Blantyre website)`;
    const body = `${message}\n\nName: ${name}\nEmail: ${email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name" className={labelClass}>
        Name
      </label>
      <input
        id="name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        className={fieldClass}
      />

      <label htmlFor="email" className={labelClass}>
        Email
      </label>
      <input
        id="email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={fieldClass}
      />

      <label htmlFor="message" className={labelClass}>
        Message
      </label>
      <textarea
        id="message"
        rows={5}
        required
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className={fieldClass}
      />

      <p>
        <button type="submit" className="btn cursor-pointer border-0">
          Send
        </button>
      </p>
      <p className="text-sm text-muted">This opens your email app with the message ready to send.</p>
    </form>
  );
}
