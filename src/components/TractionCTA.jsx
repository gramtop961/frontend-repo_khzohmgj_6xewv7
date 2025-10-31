import React from 'react';
import { CheckCircle2, Rocket, CalendarDays, Github, Mail, FileText, Rss } from 'lucide-react';

export default function TractionCTA() {
  return (
    <section id="access" className="w-full bg-[#0a0b0f] pb-16 text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h3 className="text-2xl font-semibold sm:text-3xl">Already Building</h3>
        <ul className="mt-6 grid list-none gap-3 sm:grid-cols-2">
          {[
            'Demo API processing smartwatch & ECG data',
            'LOIs from 2-3 Indian wearables',
            '>10,000 patient episodes processed',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.06] p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-400" />
              <span className="text-sm text-white/85">{item}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-10 rounded-2xl border border-cyan-400/20 bg-gradient-to-b from-cyan-500/10 to-cyan-500/5 p-6">
          <h4 className="text-xl font-semibold">Ready to Become AI-Native?</h4>
          <p className="mt-1 text-sm text-white/80">For wearable OEMs, hospitals, device makers, and trial operators</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href="#" className="inline-flex items-center gap-2 rounded-md bg-cyan-500 px-4 py-2 text-sm font-medium text-black shadow shadow-cyan-500/20 transition hover:bg-cyan-400">
              <Rocket className="h-4 w-4" /> Request API Access
            </a>
            <a href="#" className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10">
              <CalendarDays className="h-4 w-4" /> Schedule a Demo
            </a>
            <a href="#" className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10">
              <Rocket className="h-4 w-4" /> Join Our Early Partner Program
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="text-sm text-white/85">Raising ₹1–1.5 crore pre-seed | Backed by AI + Medical Expertise | India-First. Global Scale.</p>
            <p className="text-xs text-white/60">Contact: <a className="underline decoration-dotted underline-offset-2 hover:text-white" href="mailto:founders@yourcompany.com">founders@yourcompany.com</a></p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a href="#" className="inline-flex items-center gap-2 text-white/80 hover:text-white"><FileText className="h-4 w-4" /> Investor Deck</a>
            <a href="#" className="inline-flex items-center gap-2 text-white/80 hover:text-white"><Rss className="h-4 w-4" /> Blog</a>
            <a href="#" className="inline-flex items-center gap-2 text-white/80 hover:text-white"><Github className="h-4 w-4" /> GitHub</a>
            <a href="mailto:founders@yourcompany.com" className="inline-flex items-center gap-2 text-white/80 hover:text-white"><Mail className="h-4 w-4" /> Email</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
