import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Brain, ShieldCheck, Cpu, MessageSquare } from 'lucide-react';

export default function ProductOverview() {
  return (
    <section className="relative w-full bg-[#0a0b0f] text-white">
      {/* Problem */}
      <div className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-2xl font-semibold text-white/90 sm:text-3xl">
          Health Data is Drowning. Insights are Starving.
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: <Activity className="h-5 w-5" />,
              text:
                "Smartwatch OEMs can't match Apple's AI without spending ₹2–5 crore and 12–18 months.",
            },
            {
              icon: <Brain className="h-5 w-5" />,
              text:
                'Hospitals drown in ECG/EEG data—but lack staff, tools, and AI to act on it.',
            },
            {
              icon: <ShieldCheck className="h-5 w-5" />,
              text:
                'Clinical trials waste weeks manually reviewing patient monitoring data.',
            },
          ].map((p, i) => (
            <div
              key={i}
              className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:bg-white/[0.08]"
            >
              <div className="mb-3 inline-flex items-center justify-center rounded-md bg-cyan-500/10 p-2 text-cyan-400">
                {p.icon}
              </div>
              <p className="text-sm leading-relaxed text-white/85">{p.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Solution */}
      <div className="mx-auto max-w-7xl px-6 pb-6">
        <h2 className="text-2xl font-semibold sm:text-3xl">One API. Any Time-Series. Smart Insights.</h2>

        {/* Simple API flow diagram */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'Sensor Data In', icon: <Activity className="h-5 w-5" /> },
              { title: 'AI Processing', icon: <Cpu className="h-5 w-5" /> },
              { title: 'Natural Language Insights Out', icon: <MessageSquare className="h-5 w-5" /> },
            ].map((n, idx) => (
              <div key={idx} className="relative">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex h-32 items-center justify-center rounded-xl border border-white/10 bg-black/40"
                >
                  <div className="flex items-center gap-3 text-white/90">
                    <span className="text-cyan-400">{n.icon}</span>
                    <span className="text-sm font-medium">{n.title}</span>
                  </div>
                </motion.div>
                {idx < 2 && (
                  <div className="pointer-events-none absolute inset-y-0 -right-3 hidden items-center md:flex">
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="h-0.5 w-6 bg-gradient-to-r from-cyan-400 to-transparent"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Differentiators */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Native Time-Series AI',
                desc: '4x better accuracy than generic LLMs on sleep, ECG, EEG',
                icon: <Activity className="h-4 w-4" />,
              },
              {
                title: 'Explainable & Regulatory-Ready',
                desc: 'FDA/ICMR/ICD-11 compliant chain-of-thought reasoning',
                icon: <ShieldCheck className="h-4 w-4" />,
              },
              {
                title: 'Multi-Modal, One API',
                desc: 'Smartwatches, hospitals, devices, trials—unified interface',
                icon: <Cpu className="h-4 w-4" />,
              },
            ].map((d, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg border border-white/10 bg-black/40 p-4">
                <div className="mt-0.5 text-cyan-400">{d.icon}</div>
                <div>
                  <p className="text-sm font-medium text-white/90">{d.title}</p>
                  <p className="text-xs text-white/70">{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it Works */}
      <div id="demo" className="mx-auto max-w-7xl px-6 pb-20 pt-10">
        <h3 className="text-xl font-semibold sm:text-2xl">Three Steps to Actionable Health Intelligence</h3>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            {[
              {
                title: 'Connect your sensor data',
                desc: 'CSV, JSON, and real-time streaming APIs for wearables and devices',
              },
              {
                title: 'Foundation model processes time-series',
                desc: 'Purpose-built with medical context, clinical ontologies, and validation',
              },
              {
                title: 'Receive metrics + insights + explainability',
                desc: 'Structured metrics, natural language, and chain-of-thought explanations',
              },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <p className="text-sm font-medium text-white/90">Step {i + 1}: {s.title}</p>
                <p className="text-xs text-white/70">{s.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Code snippet example */}
          <motion.pre
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-xl border border-white/10 bg-black/70 p-4 text-xs leading-relaxed text-white/80"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(34,211,238,0.15),transparent_60%)]" />
            <code>
{`# Sensor data in (CSV/JSON)
POST /api/v1/ingest
{
  "device": "smartwatch",
  "stream": "ppg",
  "data": [891, 902, 905, 897, ...]
}

# AI processing (server-side)
# Model: ts-health-foundation-v0.9

# Insights out
GET /api/v1/insights?episode=123
{
  "metrics": { "hrv": 52, "arrhythmia": false },
  "insights": "Sleep stages stabilized. No ectopic beats detected.",
  "explainability": "PPG QRS morphology stable; artifact < 2%."
}`}
            </code>
          </motion.pre>
        </div>
      </div>
    </section>
  );
}
