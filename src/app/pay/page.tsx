import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Banknote,
  CreditCard,
  FileText,
  Landmark,
  MessageCircle,
  ReceiptText,
  ShieldCheck,
  Smartphone,
  Wallet,
} from "lucide-react";
import Container from "@/components/Container";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pay Online",
  description:
    "Pay Alpha Info Tech securely by UPI, card, netbanking or wallet through Razorpay. Enter the amount from your quotation or invoice.",
};

const whatsappHref = `https://wa.me/${company.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
  "Hi, I just paid Alpha Info Tech. My payment ID is: "
)}`;

const steps = [
  {
    icon: FileText,
    title: "Enter the amount",
    text: "Type the amount from your quotation or invoice, and add the invoice number if you have one.",
  },
  {
    icon: CreditCard,
    title: "Pay securely",
    text: "Fill in your name, business and what the payment is for, then pay through Razorpay.",
  },
  {
    icon: ReceiptText,
    title: "Get your receipt",
    text: `Razorpay emails you a receipt straight away. We confirm on WhatsApp within 24 hours.`,
  },
];

const methods = [
  { icon: Smartphone, label: "UPI" },
  { icon: CreditCard, label: "Cards" },
  { icon: Landmark, label: "Netbanking" },
  { icon: Wallet, label: "Wallets" },
];

const services = [
  "Business website",
  "Website + Google Workspace",
  "E-commerce website",
  "WhatsApp automation",
  "Instagram chatbot",
  "AI knowledge chatbot",
  "Customer database & dashboard",
  "Business automation",
  "Domain / hosting renewal",
  "Advance payment",
];

function PayButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={company.paymentLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-stretch overflow-hidden rounded-lg bg-ink text-white transition-transform duration-150 hover:-translate-y-0.5 ${className}`}
    >
      <span className="flex flex-1 items-center justify-center px-7 py-3.5 text-base font-semibold">
        Pay Now
      </span>
      <span className="flex items-center justify-center bg-gradient-to-br from-accent-400 to-accent-600 px-3.5">
        <ArrowUpRight size={18} strokeWidth={2.5} />
      </span>
    </a>
  );
}

export default function PayPage() {
  return (
    <>
      <section className="bg-navy py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-label text-xs text-brand-400">Pay Online</span>
            <h1 className="font-heading mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Pay {company.name}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-400">
              Pay for any of our services or invoices securely through
              Razorpay. Enter the amount from your quotation or invoice.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4">
              <PayButton className="w-full max-w-xs" />
              <p className="flex items-center gap-2 text-sm text-slate-400">
                <ShieldCheck size={16} className="text-accent-400" />
                Secured by Razorpay · opens in a new tab
              </p>
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-3">
              {methods.map((m) => (
                <li
                  key={m.label}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-navy-dim px-4 py-2 text-sm text-slate-300"
                >
                  <m.icon size={16} className="text-brand-400" />
                  {m.label}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container className="max-w-5xl">
          <h2 className="font-heading text-center text-2xl font-bold text-ink">How it works</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-black/10 bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent-400 to-accent-600 text-white">
                    <step.icon size={20} />
                  </span>
                  <span className="font-label text-xs text-ink-muted">Step {i + 1}</span>
                </div>
                <h3 className="font-heading mt-4 text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-surface py-20">
        <Container className="max-w-5xl">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-ink">What you can pay for</h2>
              <p className="mt-2 text-sm text-ink-muted">
                Choose one of these in the <strong className="text-ink">Payment for</strong> box at checkout.
              </p>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s} className="flex items-center gap-2.5 text-sm text-ink">
                    <Banknote size={16} className="shrink-0 text-brand-600" />
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-ink-muted">
                Paying for Voice2Fill?{" "}
                <Link href="/voice2fill/plans" className="font-semibold text-brand-600 hover:underline">
                  Use the Voice2Fill plans page →
                </Link>
              </p>
            </div>

            <div className="rounded-xl border border-black/10 bg-white p-6">
              <h2 className="font-heading text-xl font-bold text-ink">After you pay</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-muted">
                <li>Keep the Razorpay receipt. It has your payment ID.</li>
                <li>We match your payment and confirm on WhatsApp within 24 hours.</li>
                <li>Need a GST invoice? Enter your GSTIN at checkout.</li>
              </ul>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5a]"
              >
                <MessageCircle size={16} />
                Send your payment ID on WhatsApp
              </a>
              <p className="mt-4 text-xs text-ink-muted">
                Questions about a payment? Call {company.phones[0]} or email{" "}
                <a href={`mailto:${company.email}`} className="text-brand-600 hover:underline">
                  {company.email}
                </a>
                . See our{" "}
                <Link href="/terms" className="text-brand-600 hover:underline">
                  terms
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
