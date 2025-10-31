import React from 'react';
import { Watch, Building2, Factory, FlaskConical, BarChart3 } from 'lucide-react';

export default function CustomersMarket() {
  return (
    <section className="w-full bg-[#0b0d12] text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h3 className="text-2xl font-semibold sm:text-3xl">Built for Companies That Use Health Data</h3>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <Watch className="h-5 w-5" />, title: 'Wearable/Smartwatch OEMs', deal: '₹10–30L/annum' },
            { icon: <Building2 className="h-5 w-5" />, title: 'Hospitals & Telemedicine', deal: '₹50L–₹2Cr/annum' },
            { icon: <Factory className="h-5 w-5" />, title: 'Medical Device Manufacturers', deal: '₹30L–₹1Cr/annum' },
            { icon: <FlaskConical className="h-5 w-5" />, title: 'Pharma/Clinical Trials', deal: '₹15–40L/trial' },
          ].map((c, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-white/[0.06] p-5">
              <div className="mb-3 inline-flex items-center gap-2 text-cyan-400">
                {c.icon}
                <span className="text-xs uppercase tracking-wide text-white/60">Deal size</span>
              </div>
              <p className="text-sm font-medium text-white/90">{c.title}</p>
              <p className="text-sm text-white/70">{c.deal}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Market Opportunity */}
      <div className="mx-auto max-w-7xl px-6 pb-20">
        <h3 className="flex items-center gap-2 text-2xl font-semibold sm:text-3xl">
          <BarChart3 className="h-6 w-6 text-cyan-400" /> A ₹4B+ Market Waiting for Infrastructure
        </h3>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.06] p-5">
            <p className="text-sm font-medium text-white/90">India AI-in-healthcare</p>
            <p className="text-xs text-white/70">₹333M (2024) → ₹4.1B (2033), 31% CAGR</p>
            <div className="mt-4 h-2 w-full rounded-full bg-white/10">
              <div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: '78%' }} />
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.06] p-5">
            <p className="text-sm font-medium text-white/90">Global health-AI market</p>
            <p className="text-xs text-white/70">$187B by 2030</p>
            <div className="mt-4 h-2 w-full rounded-full bg-white/10">
              <div className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500" style={{ width: '90%' }} />
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.06] p-5">
            <p className="text-sm font-medium text-white/90">Smartwatches India</p>
            <p className="text-xs text-white/70">₹6,500 crore, 10M+ units/year</p>
            <div className="mt-4 h-2 w-full rounded-full bg-white/10">
              <div className="h-2 rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-400" style={{ width: '65%' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
