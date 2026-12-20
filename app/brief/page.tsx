import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { BriefBuilder } from "@/components/BriefBuilder";
import { site } from "@/lib/data/site";

const title = "Project Brief — BangAl Labs";
const description =
  "Describe your data, AI, or software project with a structured brief. Download BRD, PRD, and feature request templates, or send your brief to BangAl Labs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/brief" },
  openGraph: {
    title,
    description,
    url: "/brief",
    siteName: site.name,
    images: [{ url: "/images/logo-transparent.png", width: 1400, height: 1400, alt: "BangAl Labs logo" }],
    locale: "en_ID",
    type: "website"
  }
};

const steps = [
  ["Write your brief", "Fill in the form, or download a BRD, PRD, or feature request template and complete it offline."],
  ["Send it your way", "Send it through WhatsApp or email, or copy and download it to attach to your own message."],
  ["We review and reply", "BangAl Labs reads the brief and replies with questions, a call proposal, or a scoped next step."]
];

export default function BriefPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-ink px-5 pb-16 pt-32 text-white lg:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-teal">Project Brief</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-normal sm:text-5xl">Tell us what you need to build, fix, or understand.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/[0.76]">
              A clear brief saves time on both sides. Use the form for a consultation, a new project (BRD), a product or feature spec (PRD), or a feature
              request for something that already exists.
            </p>
          </div>
        </section>

        <section className="section-pad bg-[#f6f8f7]">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <BriefBuilder whatsapp={site.whatsapp} email={site.email} />
          </div>
        </section>

        <section className="section-pad bg-white">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal">How it works</p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {steps.map(([heading, text], index) => (
                <article key={heading} className="rounded border border-ink/10 bg-[#f6f8f7] p-6">
                  <p className="text-sm font-semibold text-teal">0{index + 1}</p>
                  <h2 className="mt-3 text-xl font-semibold text-ink">{heading}</h2>
                  <p className="mt-3 text-sm leading-6 text-ink/[0.64]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-ink/10 bg-white px-5 py-8 text-sm text-ink/60">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>&copy; {new Date().getFullYear()} {site.name}. AI, Data & Digital Transformation Consulting.</p>
          <Link href="/" className="font-semibold text-ink transition hover:text-teal">
            Back to home
          </Link>
        </div>
      </footer>
    </>
  );
}
