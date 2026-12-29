import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy | AdVantage Growth",
  description:
    "How AdVantage Growth collects, uses and protects the details you send through our website enquiry forms.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | AdVantage Growth",
    description:
      "How AdVantage Growth handles the details you send through our enquiry forms.",
    url: "/privacy",
    siteName: "AdVantage Growth",
    type: "website",
  },
};

function Section({ title, children }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl md:text-2xl font-bold mb-3">{title}</h2>
      <div className="space-y-3 text-gray-700 leading-relaxed">{children}</div>
    </section>
  );
}

function External({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline">
      {children}
    </a>
  );
}

export default function PrivacyPage() {
  const email = (
    <a href={`mailto:${CONTACT_EMAIL}`} className="underline break-all">
      {CONTACT_EMAIL}
    </a>
  );

  return (
    <div className="font-sans">
      <header className="flex justify-between items-center px-4 md:px-10 py-4 border-b border-gray-200">
        <Link href="/">
          <Image
            src="/logo-new.png"
            alt="AdVantage Growth home"
            width={160}
            height={107}
            className="w-32 md:w-40 h-auto"
          />
        </Link>
        <Link href="/" className="font-semibold hover:underline">
          Back to home
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-12 md:py-20">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">Privacy Policy</h1>
        <p className="text-gray-600">Last updated: 29 December 2026</p>

        <Section title="Who we are">
          <p>
            AdVantage Growth is a paid advertising agency. This policy explains
            what happens to the personal details you send us through this
            website. For any privacy question, email {email}.
          </p>
        </Section>

        <Section title="What we collect">
          <p>When you send an enquiry, we collect what you enter in the form:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>your name and email address</li>
            <li>your phone number, if you choose to give it</li>
            <li>your message</li>
          </ul>
          <p>
            Please do not include sensitive information, such as passwords or
            payment details, in your message.
          </p>
          <p>
            Like most websites, our hosting provider also processes technical
            information, such as your IP address and browser type, to deliver
            the site and keep it secure. We do not currently use advertising
            pixels or analytics tools on this website.
          </p>
        </Section>

        <Section title="How we use your details">
          <p>
            We use your details to reply to your enquiry, discuss our services
            with you and arrange a call if you ask for one. By sending the form,
            you agree to us using your details in this way. We do not sell your
            personal details.
          </p>
        </Section>

        <Section title="Services that handle your details">
          <p>We rely on these providers to run the website and receive enquiries:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              FormSubmit, which delivers the form to our inbox (
              <External href="https://formsubmit.co/privacy.pdf">privacy policy</External>)
            </li>
            <li>
              Google, which provides our Gmail inbox (
              <External href="https://policies.google.com/privacy">privacy policy</External>)
            </li>
            <li>
              Vercel, which hosts this website (
              <External href="https://vercel.com/legal/privacy-policy">privacy policy</External>)
            </li>
          </ul>
          <p>
            These providers may process information outside your country. We may
            also share information where the law requires it.
          </p>
        </Section>

        <Section title="How long we keep your details">
          <p>
            We keep enquiry details for as long as we need them to respond to
            you, provide any services you ask for and meet our legal
            obligations. You can ask us to delete them sooner.
          </p>
        </Section>

        <Section title="Your choices">
          <p>
            You can ask us for a copy of your personal details, ask us to correct
            or delete them, or withdraw your consent to our using them. Email{" "}
            {email} and we will respond. You may also have the right to complain
            to the data protection authority where you live.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            If we change how we handle personal details, we will update this page
            and the date at the top.
          </p>
        </Section>
      </main>

      <footer className="bg-black text-white py-8 text-center px-4 text-sm">
        © 2026 AdVantage Growth. All rights reserved.
      </footer>
    </div>
  );
}
