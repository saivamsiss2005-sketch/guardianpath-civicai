import React from 'react';
import { Flame, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import InteractiveMap from './InteractiveMap';

export default function AdminDashboard({ reports, onUpdateStatus }) {
  const sorted = [...reports].sort((a, b) => {
    const sevWeight = { High: 3, Medium: 2, Low: 1 };
    const scoreA = (sevWeight[a.severity] || 1) * a.clusterCount * a.confidence;
    const scoreB = (sevWeight[b.severity] || 1) * b.clusterCount * b.confidence;
    return scoreB - scoreA;
  });

  const pendingCount = reports.filter((r) => r.status === 'Pending').length;
  const inProgCount = reports.filter((r) => r.status === 'In Progress').length;
  const resolvedCount = reports.filter((r) => r.status === 'Resolved').length;

  return (
    <div className="space-y-6">
      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
          <p className="text-xs text-slate-400">Total Civic Issues</p>
          <p className="mt-1 text-2xl font-bold text-white">{reports.length}</p>
        </div>
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
          <p className="text-xs text-rose-200">Pending High-Risk</p>
          <p className="mt-1 text-2xl font-bold text-rose-300">{pendingCount}</p>
        </div>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4">
          <p className="text-xs text-amber-200">In Progress</p>
          <p className="mt-1 text-2xl font-bold text-amber-300">{inProgCount}</p>
        </div>
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
          <p className="text-xs text-emerald-200">Resolved</p>
          <p className="mt-1 text-2xl font-bold text-emerald-300">{resolvedCount}</p>
        </div>
      </div>

      {/* Heatmap View */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
          <Flame className="h-4 w-4 text-rose-400" />
          Municipal Safety &amp; Accessibility Risk Heatmap
        </div>
        <InteractiveMap reports={reports} showHeatmap={true} showHelpPoints={true} />
      </div>

      {/* Prioritized Repair Queue */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
        <div className="border-b border-slate-800 px-5 py-3.5">
          <h3 className="text-sm font-semibold text-white">
            Prioritized Repair Queue (Sorted by Severity × Cluster Count × Confidence)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/70 text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Location &amp; Category</th>
                <th className="px-4 py-3">Severity</th>
                <th className="px-4 py-3">Clusters</th>
                <th className="px-4 py-3">Freshness</th>
                <th className="px-4 py-3">Confidence</th>
                <th className="px-4 py-3">Status Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {sorted.map((r) => (
                <tr key={r.id} className="hover:bg-slate-800/30">
                  <td className="px-4 py-3 font-mono text-slate-300">{r.id}</td>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-white">{r.location}</p>
                    <p className="text-[11px] text-slate-400">{r.category} · {r.source}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        r.severity === 'High'
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      <AlertTriangle className="h-3 w-3" /> {r.severity}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-slate-200">{r.clusterCount} reports</td>
                  <td className="px-4 py-3 text-slate-400">
                    {r.daysAgo === 0 ? 'Today' : `${r.daysAgo}d ago`}
                  </td>
                  <td className="px-4 py-3 font-medium text-sky-300">
                    {(r.confidence * 100).toFixed(0)}%
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={r.status}
                      onChange={(e) => onUpdateStatus(r.id, e.target.value)}
                      className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-slate-200 focus:border-blue-500 focus:outline-none"
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
