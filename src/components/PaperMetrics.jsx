import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import {
  PAPER_ROUTE_METRICS,
  PAPER_HAZARD_METRICS,
  PAPER_CONFIDENCE_DECAY,
} from '../data/mockData';

export default function PaperMetrics() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Fig 2: Safety & Accessibility Scores by User Profile */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-white">
            Fig. 2 — Safety &amp; Accessibility Scores by User Profile (Table 1)
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Baseline shortest path vs. GuardianPath CivicAI personalized routing (all travel time increases &lt; 12%).
          </p>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PAPER_ROUTE_METRICS} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="profile" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <YAxis domain={[40, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="baselineSafety" name="Baseline Safety %" fill="#64748b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="gpSafety" name="GuardianPath Safety %" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="baselineAccess" name="Baseline Access %" fill="#475569" radius={[4, 4, 0, 0]} />
                <Bar dataKey="gpAccess" name="GuardianPath Access %" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Fig 3: Hazard Detection Performance */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="text-sm font-semibold text-white">
            Fig. 3 — Hazard Detection &amp; Report Classification (Table 2)
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Precision, Recall, and F1-Score across key visual hazard classes &amp; overall civic report accuracy (91.5%).
          </p>
          <div className="mt-4 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={PAPER_HAZARD_METRICS} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="category" tick={{ fill: '#cbd5e1', fontSize: 10 }} />
                <YAxis domain={[80, 100]} tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: 10,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="precision" name="Precision %" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="recall" name="Recall %" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="f1" name="F1-Score %" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Fig 4: Data Freshness vs Confidence */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
        <h3 className="text-sm font-semibold text-white">
          Fig. 4 — Safety &amp; Accessibility Confidence vs. Data Freshness (30 Days)
        </h3>
        <p className="mt-0.5 text-xs text-slate-400">
          Safety confidence decays faster (0.95 → 0.28, hitting 0.50 threshold at ~14 days) than accessibility confidence (0.90 → 0.46).
        </p>
        <div className="mt-4 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={PAPER_CONFIDENCE_DECAY} margin={{ top: 10, right: 20, left: -12, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
              <XAxis dataKey="days" unit="d" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
              <YAxis domain={[0, 1]} tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: 10,
                  fontSize: 12,
                }}
              />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <ReferenceLine
                y={0.5}
                stroke="#fb7185"
                strokeDasharray="6 4"
                label={{ value: 'Low Confidence (0.50)', fill: '#fda4af', fontSize: 11, position: 'insideTopRight' }}
              />
              <Line type="monotone" dataKey="safety" name="Safety Data Confidence" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="accessibility" name="Accessibility Data Confidence" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Exact Table 1 Summary */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
        <div className="border-b border-slate-800 px-5 py-3">
          <h3 className="text-sm font-semibold text-white">Table 1 — Comparative Route Recommendation Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/70 text-[11px] uppercase text-slate-400">
              <tr>
                <th className="px-4 py-2.5">User Profile</th>
                <th className="px-4 py-2.5">Baseline Safety</th>
                <th className="px-4 py-2.5">GuardianPath Safety</th>
                <th className="px-4 py-2.5">Baseline Accessibility</th>
                <th className="px-4 py-2.5">GuardianPath Accessibility</th>
                <th className="px-4 py-2.5">Travel Time Increase</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {PAPER_ROUTE_METRICS.map((row) => (
                <tr key={row.profile}>
                  <td className="px-4 py-2.5 font-semibold text-white">{row.profile}</td>
                  <td className="px-4 py-2.5 text-slate-400">{row.baselineSafety}%</td>
                  <td className="px-4 py-2.5 font-semibold text-blue-300">{row.gpSafety}%</td>
                  <td className="px-4 py-2.5 text-slate-400">{row.baselineAccess}%</td>
                  <td className="px-4 py-2.5 font-semibold text-emerald-300">{row.gpAccess}%</td>
                  <td className="px-4 py-2.5 text-amber-300">+{row.timeIncrease}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
