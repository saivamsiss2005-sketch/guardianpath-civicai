import React, { useState } from 'react';
import { Shield, AlertTriangle, Hospital, Navigation2, Flame } from 'lucide-react';
import { MAP_NODES, MAP_SEGMENTS, HELP_POINTS } from '../data/mockData';

export default function InteractiveMap({
  routes = [],
  selectedRouteId,
  onSelectRoute,
  reports = [],
  showHeatmap = false,
  showHelpPoints = true,
}) {
  const [hoveredReport, setHoveredReport] = useState(null);
  const selectedRoute = routes.find((r) => r.id === selectedRouteId) || routes[0];
  const activeSegIds = new Set(selectedRoute ? selectedRoute.segmentIds : []);

  const nodeMap = Object.fromEntries(MAP_NODES.map((n) => [n.id, n]));

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/90 shadow-2xl">
      {/* Top Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 bg-slate-900/70 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 font-medium text-slate-200">
          <Navigation2 className="h-3.5 w-3.5 text-blue-400" />
          <span>Chennai OMR–Adyar Corridor Graph</span>
          <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-400">
            Sathyabama University → Adyar Bus Depot
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Selected Route
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Active Hazard
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400" /> Help Point
          </span>
          {showHeatmap && (
            <span className="flex items-center gap-1 text-rose-400">
              <Flame className="h-3 w-3" /> Risk Heatmap Active
            </span>
          )}
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative aspect-[16/9] w-full min-h-[340px]">
        <svg
          viewBox="0 0 860 480"
          className="h-full w-full select-none"
          role="img"
          aria-label="GuardianPath CivicAI Interactive Map"
        >
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(148,163,184,0.06)"
                strokeWidth="1"
              />
            </pattern>
            <radialGradient id="heatHigh" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(244,63,94,0.58)" />
              <stop offset="55%" stopColor="rgba(245,158,11,0.22)" />
              <stop offset="100%" stopColor="rgba(244,63,94,0)" />
            </radialGradient>
            <radialGradient id="heatMed" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(251,191,36,0.45)" />
              <stop offset="60%" stopColor="rgba(251,191,36,0.12)" />
              <stop offset="100%" stopColor="rgba(251,191,36,0)" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle urban grid background */}
          <rect width="860" height="480" fill="#060d1f" />
          <rect width="860" height="480" fill="url(#grid)" />

          {/* Stylized coastline indicator (Bay of Bengal on right) */}
          <path
            d="M 815 0 Q 795 140 810 260 T 795 480 L 860 480 L 860 0 Z"
            fill="rgba(14,116,144,0.14)"
          />
          <text
            x="832"
            y="245"
            fill="rgba(56,189,248,0.35)"
            fontSize="11"
            fontWeight="600"
            letterSpacing="2"
            transform="rotate(90 832 245)"
            textAnchor="middle"
          >
            BAY OF BENGAL
          </text>

          {/* Risk Heatmap Layer */}
          {showHeatmap &&
            reports
              .filter((r) => r.status !== 'Resolved')
              .map((r) => {
                const radius = r.severity === 'High' ? 68 + r.clusterCount * 4 : 50 + r.clusterCount * 3;
                return (
                  <circle
                    key={`heat-${r.id}`}
                    cx={r.x}
                    cy={r.y}
                    r={radius}
                    fill={r.severity === 'High' ? 'url(#heatHigh)' : 'url(#heatMed)'}
                  />
                );
              })}

          {/* Base road segments */}
          {MAP_SEGMENTS.map((seg) => {
            const a = nodeMap[seg.from];
            const b = nodeMap[seg.to];
            if (!a || !b) return null;
            const isSelected = activeSegIds.has(seg.id);
            const isRisky = seg.incidents >= 2 || seg.lighting < 65;

            return (
              <g key={seg.id}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={
                    isSelected
                      ? '#10b981'
                      : isRisky
                        ? 'rgba(244,63,94,0.38)'
                        : 'rgba(100,116,139,0.42)'
                  }
                  strokeWidth={isSelected ? 6 : 3}
                  strokeLinecap="round"
                  strokeDasharray={isSelected ? undefined : isRisky ? '6 5' : undefined}
                  filter={isSelected ? 'url(#glow)' : undefined}
                />
                {isSelected && (
                  <line
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="#d1fae5"
                    strokeWidth={1.6}
                    strokeDasharray="6 10"
                    strokeLinecap="round"
                    opacity={0.7}
                  />
                )}
              </g>
            );
          })}

          {/* Help Points (Police, Hospital, Safe Zone) */}
          {showHelpPoints &&
            HELP_POINTS.map((hp) => (
              <g key={hp.id} transform={`translate(${hp.x}, ${hp.y})`}>
                <circle r="10" fill="rgba(14,165,233,0.18)" stroke="#38bdf8" strokeWidth="1.2" />
                <circle r="3.5" fill="#38bdf8" />
                <text
                  y="-13"
                  textAnchor="middle"
                  fill="#7dd3fc"
                  fontSize="9"
                  fontWeight="500"
                >
                  {hp.type}
                </text>
              </g>
            ))}

          {/* Active Civic Report / Hazard Markers */}
          {reports
            .filter((r) => r.status !== 'Resolved')
            .map((r) => (
              <g
                key={r.id}
                transform={`translate(${r.x}, ${r.y})`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredReport(r)}
                onMouseLeave={() => setHoveredReport(null)}
              >
                <circle
                  r={r.severity === 'High' ? 11 : 9}
                  fill={r.severity === 'High' ? 'rgba(244,63,94,0.28)' : 'rgba(245,158,11,0.28)'}
                  stroke={r.severity === 'High' ? '#fb7185' : '#fbbf24'}
                  strokeWidth="1.6"
                />
                <text
                  y="3.5"
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="10"
                  fontWeight="700"
                >
                  !
                </text>
              </g>
            ))}

          {/* Nodes */}
          {MAP_NODES.map((node) => {
            const isStart = node.id === 'sathyabama';
            const isEnd = node.id === 'adyar';
            const onSelected = selectedRoute?.nodes?.some((n) => n.id === node.id);

            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                {(isStart || isEnd) && (
                  <circle
                    r="15"
                    fill={isStart ? 'rgba(59,130,246,0.22)' : 'rgba(16,185,129,0.22)'}
                    stroke={isStart ? '#60a5fa' : '#34d399'}
                    strokeWidth="1.5"
                  />
                )}
                <circle
                  r={isStart || isEnd ? 7.5 : onSelected ? 5.5 : 4.2}
                  fill={isStart ? '#3b82f6' : isEnd ? '#10b981' : onSelected ? '#a7f3d0' : '#94a3b8'}
                  stroke="#020617"
                  strokeWidth="2"
                />
                <rect
                  x={node.x > 640 ? -115 : 11}
                  y="-11"
                  width="104"
                  height="18"
                  rx="4"
                  fill="rgba(2,6,23,0.78)"
                />
                <text
                  x={node.x > 640 ? -63 : 63}
                  y="1.5"
                  textAnchor="middle"
                  fill={isStart || isEnd ? '#f8fafc' : onSelected ? '#d1fae5' : '#cbd5e1'}
                  fontSize="9.5"
                  fontWeight={isStart || isEnd ? '700' : '500'}
                >
                  {node.name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Tooltip for hovered hazard */}
        {hoveredReport && (
          <div className="pointer-events-none absolute bottom-3 left-3 max-w-xs rounded-xl border border-slate-700 bg-slate-900/95 p-3 text-xs shadow-xl backdrop-blur">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-400" />
              <span className="font-semibold text-white">{hoveredReport.category}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  hoveredReport.severity === 'High'
                    ? 'bg-rose-500/20 text-rose-300'
                    : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {hoveredReport.severity}
              </span>
            </div>
            <p className="mt-1 font-medium text-slate-300">{hoveredReport.location}</p>
            <p className="mt-0.5 text-slate-400">{hoveredReport.description}</p>
            <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-400">
              <span>{hoveredReport.clusterCount} clustered reports</span>
              <span>Confidence: {(hoveredReport.confidence * 100).toFixed(0)}%</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Route Switcher Strip */}
      {routes.length > 0 && onSelectRoute && (
        <div className="flex flex-wrap gap-2 border-t border-slate-800/80 bg-slate-900/60 px-4 py-2.5">
          {routes.map((r, idx) => (
            <button
              key={r.id}
              onClick={() => onSelectRoute(r.id)}
              className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                r.id === selectedRouteId
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200'
                  : 'border-slate-700/80 bg-slate-800/60 text-slate-300 hover:border-slate-600'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  idx === 0 ? 'bg-emerald-400' : 'bg-slate-400'
                }`}
              />
              <span>{r.name}</span>
              <span className="rounded bg-slate-950/60 px-1.5 py-0.5 text-[10px] text-slate-300">
                Score {r.finalScore}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
