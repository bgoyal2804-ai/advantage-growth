"use client";

import Link from "next/link";
import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

// Sends the form's named fields by email through FormSubmit. The visitor is
// only thanked, and the form only cleared, once FormSubmit accepts the enquiry.
export default function EnquiryForm({
  subject,
  buttonLabel,
  buttonClassName,
  className,
  children,
}) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    setStatus("sending");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...Object.fromEntries(new FormData(form)),
          _subject: subject,
          _captcha: "false",
        }),
      });
      const result = await res.json();
      // FormSubmit can answer 200 with success "false", e.g. before activation.
      if (!res.ok || String(result.success) !== "true") {
        throw new Error("Enquiry not accepted");
      }
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      {children}

      <button
        type="submit"
        disabled={status === "sending"}
        className={buttonClassName}
      >
        {status === "sending" ? "Sending…" : buttonLabel}
      </button>

      <div role="status" className="text-base">
        {status === "sent" && (
          <p className="text-green-800">Thank you. Your enquiry has been sent.</p>
        )}
        {status === "error" && (
          <p className="text-red-700">
            Sorry, your enquiry could not be sent. Please try again, or email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline break-all">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        )}
      </div>

      <p className="text-sm text-gray-600">
        We use your details only to respond to your enquiry. See our{" "}
        <Link href="/privacy" className="underline">
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
