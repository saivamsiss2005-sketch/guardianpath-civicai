import React, { useState } from 'react';
import { Camera, Upload, CheckCircle2, AlertTriangle, Layers, Send } from 'lucide-react';
import { SAMPLE_CV_SCENARIOS, MAP_SEGMENTS } from '../data/mockData';

export default function HazardDetection({ reports, onAddReport }) {
  const [selectedScenario, setSelectedScenario] = useState(SAMPLE_CV_SCENARIOS[0]);
  const [uploadedPreview, setUploadedPreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState('');

  const [form, setForm] = useState({
    segmentId: 'seg5',
    location: 'Karapakkam Bus Bay',
    category: 'Pothole',
    severity: 'High',
    description: '',
  });

  const handleScan = (scenario) => {
    setUploadedPreview(null);
    setScanning(true);
    setTimeout(() => {
      setSelectedScenario(scenario);
      setForm((prev) => ({
        ...prev,
        category: scenario.detectedClass,
        severity: scenario.severity,
        description: scenario.recommendation,
      }));
      setScanning(false);
    }, 550);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedPreview(url);
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
    }, 700);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newId = `RPT-${1046 + reports.length}`;
    const coordMap = {
      seg2: { x: 295, y: 342 },
      seg5: { x: 430, y: 262 },
      seg8: { x: 518, y: 206 },
      seg9: { x: 605, y: 150 },
      seg3: { x: 258, y: 308 },
      seg6: { x: 455, y: 325 },
    };
    const pos = coordMap[form.segmentId] || { x: 400, y: 270 };
    const report = {
      id: newId,
      segmentId: form.segmentId,
      location: form.location || 'Reported Corridor',
      category: form.category,
      severity: form.severity,
      description: form.description || `${form.category} reported via GuardianPath CivicAI web portal.`,
      daysAgo: 0,
      clusterCount: 1,
      confidence: selectedScenario.confidence,
      status: 'Pending',
      x: pos.x + Math.floor(Math.random() * 14 - 7),
      y: pos.y + Math.floor(Math.random() * 14 - 7),
      source: uploadedPreview ? 'CV Upload + User Report' : 'CV + Crowd Verified',
    };
    onAddReport(report);
    setSubmittedNotice(`Report ${newId} validated and injected into live route scoring & admin heatmap.`);
    setTimeout(() => setSubmittedNotice(''), 4000);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Computer Vision Analyzer */}
      <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Camera className="h-5 w-5 text-blue-400" />
              Computer Vision Hazard Detection
            </h2>
            <p className="text-xs text-slate-400">
              Detect potholes, stairs, blocked paths, and damaged footpaths before recommending routes.
            </p>
          </div>
          <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/15 px-3 py-1.5 text-xs font-medium text-blue-200 hover:bg-blue-500/25">
            <Upload className="h-3.5 w-3.5" />
            Upload Road Image
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
        </div>

        {/* Scenario Pills */}
        <div className="flex flex-wrap gap-2">
          {SAMPLE_CV_SCENARIOS.map((s) => (
            <button
              key={s.id}
              onClick={() => handleScan(s)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                selectedScenario.id === s.id && !uploadedPreview
                  ? 'border-blue-500 bg-blue-500/20 text-blue-100'
                  : 'border-slate-700 bg-slate-800/60 text-slate-300 hover:border-slate-600'
              }`}
            >
              {s.detectedClass}
            </button>
          ))}
        </div>

        {/* Detection Canvas */}
        <div className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 aspect-[16/9]">
          {uploadedPreview ? (
            <img
              src={uploadedPreview}
              alt="Uploaded hazard"
              className="h-full w-full object-cover opacity-85"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),transparent_65%)]" />
              {/* Stylized road surface visual */}
              <svg viewBox="0 0 640 360" className="h-full w-full">
                <rect width="640" height="360" fill="#0f172a" />
                <polygon points="120,360 260,120 380,120 520,360" fill="#1e293b" />
                <line x1="320" y1="120" x2="320" y2="360" stroke="#475569" strokeWidth="4" strokeDasharray="18 16" />
                {selectedScenario.id === 'pothole' && (
                  <ellipse cx="315" cy="245" rx="95" ry="42" fill="#020617" stroke="#334155" strokeWidth="6" />
                )}
                {selectedScenario.id === 'stairs' && (
                  <g fill="#334155" stroke="#64748b" strokeWidth="2">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <rect key={i} x={150 + i * 16} y={135 + i * 28} width={340 - i * 32} height="22" rx="2" />
                    ))}
                  </g>
                )}
                {selectedScenario.id === 'blocked' && (
                  <g>
                    <rect x="220" y="135" width="210" height="120" rx="8" fill="#7c2d12" stroke="#fb923c" strokeWidth="3" />
                    <path d="M235 160 L415 160 M235 195 L415 195 M235 230 L415 230" stroke="#fdba74" strokeWidth="6" />
                  </g>
                )}
                {selectedScenario.id === 'footpath' && (
                  <g>
                    <polygon points="120,260 520,260 550,330 90,330" fill="#334155" />
                    <path d="M180 265 L245 315 L310 278 L395 322 L460 270" fill="none" stroke="#020617" strokeWidth="8" strokeLinecap="round" />
                  </g>
                )}
              </svg>
            </div>
          )}

          {/* Simulated Bounding Box */}
          {!scanning && (
            <div
              className="absolute rounded-lg border-2 border-amber-400 bg-amber-400/10 shadow-[0_0_20px_rgba(251,191,36,0.3)] transition-all duration-300"
              style={{
                left: `${selectedScenario.box.x}%`,
                top: `${selectedScenario.box.y}%`,
                width: `${selectedScenario.box.w}%`,
                height: `${selectedScenario.box.h}%`,
              }}
            >
              <div className="inline-flex items-center gap-1.5 rounded-br-md bg-amber-400 px-2 py-0.5 text-[11px] font-bold text-slate-950">
                <span>{selectedScenario.detectedClass}</span>
                <span>{(selectedScenario.confidence * 100).toFixed(1)}%</span>
              </div>
            </div>
          )}

          {scanning && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/75 backdrop-blur-sm">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
              <p className="mt-2 text-xs font-medium text-blue-200">Running CV hazard classifier...</p>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-white">{selectedScenario.title}</span>
            <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
              Severity: {selectedScenario.severity}
            </span>
          </div>
          <p className="mt-1.5 text-slate-300">{selectedScenario.recommendation}</p>
        </div>
      </div>

      {/* Crowd-Sourced Civic Report Form */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 lg:col-span-5">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
          <Layers className="h-5 w-5 text-emerald-400" />
          Submit Civic Hazard Report
        </h2>
        <p className="mt-0.5 text-xs text-slate-400">
          Validated reports immediately update route safety/accessibility scores and the admin heatmap.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3 text-xs">
          <div>
            <label className="mb-1 block font-medium text-slate-300">Corridor Segment</label>
            <select
              value={form.segmentId}
              onChange={(e) => setForm({ ...form, segmentId: e.target.value })}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-blue-500 focus:outline-none"
            >
              {MAP_SEGMENTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.from} → {s.to} ({s.distanceKm} km)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block font-medium text-slate-300">Exact Landmark / Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="e.g., Sholinganallur Signal Footpath"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-medium text-slate-300">Issue Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-blue-500 focus:outline-none"
              >
                <option>Pothole</option>
                <option>Stairs</option>
                <option>Blocked Path</option>
                <option>Damaged Footpath</option>
                <option>Poor Lighting</option>
                <option>Open Drain</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-medium text-slate-300">Severity</label>
              <select
                value={form.severity}
                onChange={(e) => setForm({ ...form, severity: e.target.value })}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-blue-500 focus:outline-none"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block font-medium text-slate-300">Observation Details</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe surface condition, lighting, or mobility obstacle..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            <Send className="h-4 w-4" />
            Validate &amp; Submit Report
          </button>

          {submittedNotice && (
            <div className="flex items-start gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-2.5 text-emerald-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{submittedNotice}</span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
