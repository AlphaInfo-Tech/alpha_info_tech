import type { Metadata } from "next";
import Image from "next/image";
import {
  AlertTriangle,
  Box,
  Check,
  CheckCircle2,
  Compass,
  Download,
  FileText,
  MessageCircle,
  Minus,
  MousePointerClick,
  Footprints,
  Palette,
  Search,
  Share2,
} from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/Button";
import { company, siteMaps } from "@/lib/content";
import { normPhone } from "@/lib/phone";

export const metadata: Metadata = {
  title: "3D Site Maps for Plot Layouts",
  description:
    "Turn your DTCP layout into a live 3D site map. Buyers see every plot, its facing, size and status on their phone, and enquire on WhatsApp in one tap.",
};

const featureIcons = {
  "3d": Box,
  status: Palette,
  details: MousePointerClick,
  compass: Compass,
  search: Search,
  street: Footprints,
  whatsapp: MessageCircle,
  share: Share2,
};


const whatsappUrl = `https://wa.me/91${normPhone(company.whatsapp)}`;

export default function SiteMapsPage() {
  const { pricing } = siteMaps;
  const pricesReady = pricing.plans.every((plan) => plan.plots && plan.price);

  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden bg-navy py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <span className="font-label text-xs text-brand-400">{siteMaps.eyebrow}</span>
              <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {siteMaps.title}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
                {siteMaps.intro}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={siteMaps.demoUrl}>Try the Live Demo</Button>
                <Button href="/contact" variant="secondary">
                  Book a Free Call
                </Button>
                <Button href="/pay" variant="secondary">
                  Pay Online
                </Button>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[300px]">
              <div
                aria-hidden="true"
                className="absolute -inset-10 rounded-full bg-gradient-to-br from-accent-400/25 to-accent-600/25 blur-3xl"
              />
              <div className="relative rounded-[2.5rem] border border-white/15 bg-navy-dim p-3 shadow-2xl">
                <Image
                  src="/3d-site-maps/demo-phone.jpg"
                  alt="A 3D site map on a phone: plots shaded by status along a road, with Plot No. 21 selected showing 1,537 sq.ft (3.53 cents), East facing, and an Enquire on WhatsApp button."
                  width={585}
                  height={1266}
                  sizes="300px"
                  preload
                  className="h-auto w-full rounded-[2rem]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* The problem */}
      <section className="bg-white py-24">
        <Container className="max-w-5xl">
          <SectionHeading
            eyebrow="Problems we solve"
            title="Selling plots from a PDF is hard work"
            align="center"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {siteMaps.problems.map((problem) => (
              <div
                key={problem.title}
                className="card-notch rounded-xl border border-black/10 bg-surface p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white">
                  <AlertTriangle size={20} className="text-brand-600" />
                </span>
                <h3 className="font-heading mt-5 text-lg font-bold text-ink">{problem.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* The solution */}
      <section className="bg-brand-600 py-20">
        <Container className="max-w-3xl text-center">
          <span className="font-label text-xs text-brand-100">What we build</span>
          <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One link. Your whole layout. Always up to date.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-brand-50">
            The 3D site map is a web page built from your own approved layout. It opens in any
            phone browser. Buyers don&apos;t install an app or sign in.
          </p>
        </Container>
      </section>

      {/* Features */}
      <section className="bg-white py-24">
        <Container>
          <SectionHeading
            eyebrow="Features"
            title="What your buyers see"
            description="Everything a buyer asks before a site visit, answered on screen."
            align="center"
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteMaps.features.map((feature) => {
              const Icon = featureIcons[feature.key as keyof typeof featureIcons];
              return (
                <div key={feature.key} className="rounded-xl border border-black/10 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50">
                    <Icon size={20} className="text-brand-600" />
                  </span>
                  <h3 className="font-heading mt-5 text-base font-bold text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* For the promoter */}
      <section className="bg-navy py-24">
        <Container className="max-w-5xl">
          <SectionHeading
            eyebrow="For the promoter"
            title="Built for the way you already sell"
            align="center"
            dark
          />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2">
            {siteMaps.promoterBenefits.map((benefit, i) => (
              <li
                key={benefit.title}
                className={`flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-6 ${
                  i === siteMaps.promoterBenefits.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-accent-400" />
                <span>
                  <span className="font-heading block font-bold text-white">{benefit.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-slate-400">
                    {benefit.description}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* How it works */}
      <section className="bg-surface py-24">
        <Container>
          <SectionHeading
            eyebrow="Simple process"
            title="From DTCP map to live 3D site in 4 steps"
            align="center"
          />
          <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteMaps.steps.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-black/10 bg-white p-6">
                <span className="font-heading flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent-400 to-accent-600 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="font-heading mt-5 text-lg font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.description}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col items-center gap-4 text-center">
            {siteMaps.turnaroundDays && (
              <p className="text-sm text-ink-muted">
                <span className="font-semibold text-ink">Typical turnaround:</span>{" "}
                {siteMaps.turnaroundDays} working days after we receive complete details.
              </p>
            )}
            <Button href={siteMaps.intakeUrl}>Start with the Client Form</Button>
          </div>
        </Container>
      </section>

      {/* Checklist + who it's for */}
      <section className="bg-white py-24">
        <Container className="max-w-6xl">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Checklist" title="What we need from you" />
              <ul className="mt-8 space-y-3">
                {siteMaps.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink/80">
                    <FileText size={18} className="mt-1 shrink-0 text-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={siteMaps.templateUrl}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 underline underline-offset-4"
              >
                <Download size={16} />
                Download the plot list Excel template
              </a>
              <p className="mt-6 rounded-lg bg-surface p-4 text-sm leading-relaxed text-ink-muted">
                Don&apos;t have everything? Send what you have and we&apos;ll help with the rest.
              </p>
              <div className="mt-6">
                <Button href={siteMaps.intakeUrl}>Upload Your Layout Details</Button>
              </div>
            </div>
            <div>
              <SectionHeading eyebrow="Built for" title="Who it's for" />
              <ul className="mt-8 space-y-4">
                {siteMaps.audiences.map((audience) => (
                  <li
                    key={audience.title}
                    className="rounded-xl border border-black/10 bg-surface p-5"
                  >
                    <span className="font-heading font-bold text-ink">{audience.title}</span>{" "}
                    <span className="text-ink-muted">{audience.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section className="bg-surface py-24">
        <Container className="max-w-5xl">
          <SectionHeading
            eyebrow="Pricing"
            title="Pay once per project. No surprises."
            align="center"
          />
          {pricesReady ? (
            <>
              <div className="mt-14 overflow-x-auto rounded-xl border border-black/10 bg-white">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-black/10">
                      <th className="p-4" />
                      {pricing.plans.map((plan) => (
                        <th key={plan.name} className="font-heading p-4 text-base text-ink">
                          {plan.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/5">
                    <tr>
                      <th className="p-4 font-medium text-ink-muted">Plots</th>
                      {pricing.plans.map((plan) => (
                        <td key={plan.name} className="p-4 text-ink">
                          {plan.plots}
                        </td>
                      ))}
                    </tr>
                    {pricing.features.map((feature) => (
                      <tr key={feature.label}>
                        <th className="p-4 font-medium text-ink-muted">{feature.label}</th>
                        {feature.included.map((yes, i) => (
                          <td key={pricing.plans[i].name} className="p-4">
                            {yes ? (
                              <Check size={18} className="text-accent-500" aria-label="Included" />
                            ) : (
                              <Minus size={18} className="text-ink-muted" aria-label="Not included" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                    {pricing.updatesIncluded && (
                      <tr>
                        <th className="p-4 font-medium text-ink-muted">Status updates included</th>
                        {pricing.plans.map((plan) => (
                          <td key={plan.name} className="p-4 text-ink">
                            {pricing.updatesIncluded}
                          </td>
                        ))}
                      </tr>
                    )}
                    <tr>
                      <th className="p-4 font-medium text-ink">Price</th>
                      {pricing.plans.map((plan) => (
                        <td key={plan.name} className="font-heading p-4 text-lg font-bold text-ink">
                          {plan.price}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
              {pricing.hostingNote && (
                <p className="mt-4 text-center text-sm text-ink-muted">{pricing.hostingNote}</p>
              )}
            </>
          ) : (
            <div className="mx-auto mt-12 max-w-2xl rounded-xl border border-black/10 bg-white p-8 text-center">
              <p className="font-heading text-xl font-bold text-ink">{pricing.quoteNote}</p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Button href={whatsappUrl}>Ask for a Quote on WhatsApp</Button>
                <Button href="/contact" variant="secondary">
                  Contact Us
                </Button>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Questions" title="Before you start" align="center" />
          <dl className="mt-12 space-y-4">
            {siteMaps.faqs.map((faq) => (
              <div key={faq.q} className="rounded-lg border border-black/10 bg-surface p-6">
                <dt className="font-heading text-base font-bold text-ink">{faq.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-muted">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Closing CTA */}
      <section className="bg-navy">
        <Container className="flex flex-col items-center gap-8 py-20 text-center">
          <h2 className="font-heading max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to show buyers your layout, not just tell them?
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-slate-400">
            See the demo, then send us your layout. We&apos;ll show you what it looks like before
            you pay.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href={siteMaps.demoUrl}>Try the Live Demo</Button>
            <Button href="/contact" variant="secondary">
              Book a Free Strategy Call
            </Button>
            <Button href="/pay" variant="secondary">
              Pay Online
            </Button>
          </div>
          <a
            href={whatsappUrl}
            className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"
          >
            <MessageCircle size={16} className="text-accent-400" />
            WhatsApp: {company.whatsapp}
          </a>
        </Container>
      </section>
    </>
  );
}
