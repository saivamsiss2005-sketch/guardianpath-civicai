import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  Navigation,
  Camera,
  Siren,
  LayoutDashboard,
  BarChart3,
  Sun,
  Sunset,
  Moon,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Footprints,
} from 'lucide-react';
import { USER_PROFILES, INITIAL_REPORTS } from './data/mockData';
import { generateCandidateRoutes } from './utils/scoringEngine';
import InteractiveMap from './components/InteractiveMap';
import HazardDetection from './components/HazardDetection';
import SosEmergency from './components/SosEmergency';
import AdminDashboard from './components/AdminDashboard';
import PaperMetrics from './components/PaperMetrics';

const NAV_TABS = [
  { id: 'navigator', label: 'Safe Navigator', icon: Navigation },
  { id: 'hazards', label: 'CV Hazard Detection', icon: Camera },
  { id: 'sos', label: 'SOS & Fallback', icon: Siren },
  { id: 'admin', label: 'Civic Admin', icon: LayoutDashboard },
  { id: 'metrics', label: 'Paper Results', icon: BarChart3 },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('navigator');
  const [profileId, setProfileId] = useState('women');
  const [timeOfDay, setTimeOfDay] = useState('night');
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [selectedRouteId, setSelectedRouteId] = useState(null);

  const activeProfile = USER_PROFILES.find((p) => p.id === profileId) || USER_PROFILES[0];

  const { routes, recommended, baseline, explanation } = useMemo(
    () => generateCandidateRoutes(profileId, timeOfDay, reports),
    [profileId, timeOfDay, reports]
  );

  const effectiveSelectedId = selectedRouteId && routes.some((r) => r.id === selectedRouteId)
    ? selectedRouteId
    : recommended.id;
  const effectiveSelected = routes.find((r) => r.id === effectiveSelectedId) || recommended;

  const handleAddReport = (newReport) => {
    setReports((prev) => [newReport, ...prev]);
  };

  const handleUpdateStatus = (id, status) => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-emerald-500 shadow-lg shadow-blue-900/30">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">
                GuardianPath CivicAI
              </h1>
              <p className="text-[11px] text-slate-400">
                Safety &amp; Accessibility-Aware Navigation · Sathyabama Institute of Science &amp; Technology
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? tab.id === 'sos'
                        ? 'bg-rose-600 text-white shadow'
                        : 'bg-blue-600 text-white shadow'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {activeTab === 'navigator' && (
          <div className="space-y-6">
            {/* Profile & Time Controls */}
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  1. Select User Mobility &amp; Safety Profile
                </p>
                <div className="flex flex-wrap gap-2">
                  {USER_PROFILES.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setProfileId(p.id);
                        setSelectedRouteId(null);
                      }}
                      className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                        profileId === p.id
                          ? 'border-blue-500 bg-blue-500/20 text-white shadow-sm'
                          : 'border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-slate-400">{activeProfile.description}</p>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-slate-800 lg:pl-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  2. Trip Time Condition
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'day', label: 'Day', icon: Sun },
                    { id: 'evening', label: 'Evening', icon: Sunset },
                    { id: 'night', label: 'Night', icon: Moon },
                  ].map((t) => {
                    const Icon = t.icon;
                    return (
                      <button
                        key={t.id}
                        onClick={() => {
                          setTimeOfDay(t.id);
                          setSelectedRouteId(null);
                        }}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition ${
                          timeOfDay === t.id
                            ? 'border-amber-500/60 bg-amber-500/20 text-amber-200'
                            : 'border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {t.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-[11px] text-slate-400">
                  Weights: Safety {(activeProfile.weights.safety * 100).toFixed(0)}% · Access {(activeProfile.weights.accessibility * 100).toFixed(0)}% · Time {(activeProfile.weights.time * 100).toFixed(0)}% · Freshness {(activeProfile.weights.confidence * 100).toFixed(0)}%
                </p>
              </div>
            </div>

            {/* Map + Explainable Route Panel */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <InteractiveMap
                  routes={routes}
                  selectedRouteId={effectiveSelectedId}
                  onSelectRoute={setSelectedRouteId}
                  reports={reports}
                  showHeatmap={false}
                  showHelpPoints={true}
                />
              </div>

              {/* Right Column: RAG Explanation & Route Cards */}
              <div className="space-y-4 lg:col-span-4">
                {/* RAG Explainability Card */}
                <div className="rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-950/50 to-slate-900/90 p-4 shadow-lg">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-300">
                    <Sparkles className="h-4 w-4" />
                    RAG + LLM Route Explanation
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-white">{explanation.headline}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{explanation.summary}</p>
                  <div className="mt-3 space-y-1.5 border-t border-emerald-500/20 pt-2.5">
                    {explanation.retrievedContext.map((line, i) => (
                      <p key={i} className="text-[11px] text-slate-400">
                        • {line}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Ranked Routes List */}
                <div className="space-y-2.5">
                  {routes.map((route, idx) => {
                    const isSelected = route.id === effectiveSelectedId;
                    const isTop = idx === 0;
                    return (
                      <button
                        key={route.id}
                        onClick={() => setSelectedRouteId(route.id)}
                        className={`w-full rounded-xl border p-3.5 text-left transition ${
                          isSelected
                            ? 'border-emerald-500/70 bg-slate-900 shadow-lg'
                            : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-1.5">
                              {isTop && (
                                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                                  #1 RECOMMENDED
                                </span>
                              )}
                              <span className="text-[10px] text-slate-400">{route.tag}</span>
                            </div>
                            <p className="mt-1 text-xs font-bold text-white">{route.name}</p>
                          </div>
                          <span className="rounded-lg bg-slate-950 px-2 py-1 text-xs font-bold text-emerald-300">
                            {route.finalScore}
                          </span>
                        </div>

                        <div className="mt-2.5 grid grid-cols-4 gap-2 text-[11px]">
                          <div className="rounded bg-slate-950/70 px-2 py-1">
                            <span className="block text-[9px] text-slate-400">Safety</span>
                            <span className="font-semibold text-blue-300">{route.avgSafety}%</span>
                          </div>
                          <div className="rounded bg-slate-950/70 px-2 py-1">
                            <span className="block text-[9px] text-slate-400">Access</span>
                            <span className="font-semibold text-emerald-300">{route.avgAccess}%</span>
                          </div>
                          <div className="rounded bg-slate-950/70 px-2 py-1">
                            <span className="block text-[9px] text-slate-400">Time</span>
                            <span className="font-semibold text-slate-200">{route.totalTime}m</span>
                          </div>
                          <div className="rounded bg-slate-950/70 px-2 py-1">
                            <span className="block text-[9px] text-slate-400">Fresh</span>
                            <span className="font-semibold text-sky-300">{route.avgConf}%</span>
                          </div>
                        </div>

                        <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                          <span className="inline-flex items-center gap-1">
                            <Footprints className="h-3 w-3" /> {route.totalDist} km
                          </span>
                          <span className="inline-flex items-center gap-1">
                            {route.totalHazards > 0 ? (
                              <AlertTriangle className="h-3 w-3 text-amber-400" />
                            ) : (
                              <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                            )}
                            {route.totalHazards} hazard/incident flag(s)
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hazards' && (
          <HazardDetection reports={reports} onAddReport={handleAddReport} />
        )}

        {activeTab === 'sos' && (
          <SosEmergency activeProfile={activeProfile} activeRoute={effectiveSelected} />
        )}

        {activeTab === 'admin' && (
          <AdminDashboard reports={reports} onUpdateStatus={handleUpdateStatus} />
        )}

        {activeTab === 'metrics' && <PaperMetrics />}
      </main>

      {/* Footer */}
      <footer className="mt-8 border-t border-slate-800/80 bg-slate-950 py-4 text-center text-[11px] text-slate-500">
        GuardianPath CivicAI · Final Year Engineering Project · D. Sheema, Saivamsi.SS, Sai Kiran.P, Aiswarya.S, C.A. Daphine Desona Clemency
      </footer>
    </div>
  );
}
