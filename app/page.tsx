import type { Metadata } from "next";
import { contactEmail } from "./site-config";

export const metadata: Metadata = {
  title: "Virtual Reception & Customer Experience",
  description: "Explore PulseIQ Operations' planned human virtual receptionist services, lead intake, appointment scheduling and customer experience reporting.",
  alternates: { canonical: "/" },
};

const services = [
  ["Live reception", "A professional human voice for inbound calls, message taking and approved call transfers during agreed coverage hours."],
  ["Lead intake", "Capture contact information, service needs and urgency using your business's approved intake process."],
  ["Appointment scheduling", "Book or reschedule appointments using your approved calendar and scheduling rules."],
  ["Customer experience reporting", "Review inquiry volume, outcomes, recurring questions and opportunities to improve follow-up."],
];
const plans = [
  { name: "Essential", price: "$199", minutes: "60 receptionist minutes", features: ["Custom greeting and call scripts", "Message and lead capture", "Monthly activity summary"] },
  { name: "Growth", price: "$399", minutes: "150 receptionist minutes", features: ["Everything in Essential", "Appointment scheduling", "Approved call routing", "Monthly performance report"] },
  { name: "Pro", price: "$699", minutes: "300 receptionist minutes", features: ["Everything in Growth", "Enhanced intake workflows", "Quality review and reporting", "Monthly improvement recommendations"] },
];
const inquiry = "mailto:" + contactEmail + "?subject=" + encodeURIComponent("PulseIQ founding client inquiry") + "&body=" + encodeURIComponent("Business name:\nIndustry:\nEstimated monthly calls:\nRequested coverage hours and time zone:\nServices needed:\n");
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1720] text-slate-100">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6 py-7">
        <a href="/" className="text-xl font-bold tracking-tight">Pulse<span className="text-teal-300">IQ</span> <span className="text-sm font-medium text-slate-300">Operations</span></a>
        <nav aria-label="Main navigation" className="flex flex-wrap gap-4 text-sm font-semibold">
          <a href="#services">Services</a><a href="#pricing">Reception pricing</a><a href="/workspace">Operations tools</a><a href={inquiry} className="text-teal-300">Join the interest list</a>
        </nav>
      </header>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-widest text-teal-300">Virtual reception & customer experience • Founding client interest</p>
          <h1 className="text-4xl font-bold leading-tight sm:text-6xl">Every call matters. Every interaction counts.</h1>
          <p className="mt-6 max-w-xl text-lg text-slate-300">Human reception, thoughtful customer support and intelligent operations reporting for growing service businesses.</p>
          <p className="mt-4 text-sm text-slate-300">We are preparing to launch. Coverage, availability and final pricing will be confirmed before you commit.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href={inquiry} className="rounded-xl bg-teal-300 px-6 py-3 font-bold text-slate-950">Become a founding client</a><a href="#pricing" className="rounded-xl border border-slate-500 px-6 py-3 font-semibold">Explore proposed plans</a></div>
        </div>
        <div className="rounded-3xl border border-slate-700 bg-slate-900 p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300">The PulseIQ approach</p>
          <h2 className="mt-4 text-2xl font-bold">From first ring to actionable insight.</h2>
          {["Answer and understand", "Capture the right information", "Route or schedule the next step", "Review outcomes and improve"].map((step, i) => <div key={step} className="mt-4 flex items-center gap-4 border-b border-slate-700 pb-4"><span className="rounded-lg bg-teal-300/15 px-3 py-1 font-mono text-teal-300">0{i+1}</span><span>{step}</span></div>)}
        </div>
      </section>
      <section id="services" className="bg-[#f3f6f5] px-6 py-16 text-slate-900"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-bold">Your front office, supported.</h2><p className="mt-3 text-slate-600">Planned services for contractors, home service companies and other small businesses.</p><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{services.map(([name, body]) => <article key={name} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="text-xl font-bold">{name}</h3><p className="mt-3 text-slate-600">{body}</p></article>)}</div></div></section>
      <section id="pricing" className="mx-auto max-w-6xl px-6 py-16"><h2 className="text-3xl font-bold">Founding client plans</h2><p className="mt-3 text-slate-300">Proposed monthly pricing. No purchase or payment is required to express interest.</p><div className="mt-8 grid gap-5 md:grid-cols-3">{plans.map(plan => <article key={plan.name} className="flex flex-col rounded-2xl border border-slate-700 bg-slate-900 p-6"><h3 className="text-xl font-bold">{plan.name}</h3><p className="mt-3 text-4xl font-bold text-teal-300">{plan.price}<span className="text-sm font-normal text-slate-300"> / month</span></p><p className="mt-3 font-semibold">{plan.minutes}</p><ul className="my-5 flex-1 space-y-3 text-sm text-slate-300">{plan.features.map(feature => <li key={feature}>✓ {feature}</li>)}</ul><a href={inquiry} className="rounded-xl border border-teal-300 px-4 py-3 font-bold text-teal-300">Request availability</a></article>)}</div><p className="mt-6 text-sm text-slate-300">Proposed overage: $3.50 per receptionist minute. Coverage windows, billing increments, exclusions, and escalation procedures will be agreed in writing before service starts. No 24/7 or emergency dispatch commitment.</p></section>
      <section className="bg-[#f3f6f5] px-6 py-16 text-slate-900"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-bold">More than an answering service.</h2><p className="mt-4 max-w-3xl text-slate-600">PulseIQ already provides tools for understanding missed leads, operating costs and business performance. Keep using the existing workspace and analysis tools while we develop the reception service.</p><div className="mt-6 flex flex-wrap gap-4"><a href="/workspace" className="rounded-xl bg-slate-900 px-5 py-3 font-bold text-white">Open operations workspace</a><a href="/pricing" className="rounded-xl border border-slate-400 px-5 py-3 font-semibold">Existing analytics plans</a></div></div></section>
      <section className="mx-auto max-w-6xl px-6 py-16"><h2 className="text-3xl font-bold">Tell us about your front office.</h2><p className="mt-3 text-slate-300">Share your business, estimated call volume and preferred coverage hours. An inquiry is not a booking or a service commitment.</p><a href={inquiry} className="mt-6 inline-block rounded-xl bg-teal-300 px-6 py-3 font-bold text-slate-950">Email a founding client inquiry</a></section>
    </main>
  );
}
