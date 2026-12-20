import React, { useState, useEffect } from 'react';
import { PhoneCall, ShieldAlert, WifiOff, Wifi, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { HELP_POINTS } from '../data/mockData';

export default function SosEmergency({ activeProfile, activeRoute }) {
  const [sosState, setSosState] = useState('idle'); // idle | preparing | sent
  const [countdown, setCountdown] = useState(3);
  const [lowConnectivity, setLowConnectivity] = useState(false);
  const [prepTime, setPrepTime] = useState(null);

  useEffect(() => {
    if (sosState !== 'preparing') return;
    if (countdown <= 0) {
      setSosState('sent');
      setPrepTime(2.8); // matches prototype benchmark in paper
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 900);
    return () => clearTimeout(timer);
  }, [sosState, countdown]);

  const triggerSos = () => {
    setCountdown(3);
    setPrepTime(null);
    setSosState('preparing');
  };

  const resetSos = () => {
    setSosState('idle');
    setCountdown(3);
    setPrepTime(null);
  };

  const timestamp = new Date().toLocaleTimeString();

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Main SOS Trigger Panel */}
      <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center lg:col-span-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-xs text-slate-300">
          {lowConnectivity ? (
            <>
              <WifiOff className="h-3.5 w-3.5 text-amber-400" />
              <span>Low-Connectivity SMS / Offline Packet Fallback Active</span>
            </>
          ) : (
            <>
              <Wifi className="h-3.5 w-3.5 text-emerald-400" />
              <span>Live GPS + Emergency Network Connected</span>
            </>
          )}
        </div>

        <div className="relative my-4 flex items-center justify-center">
          {sosState !== 'idle' && (
            <span className="sos-pulse absolute h-44 w-44 rounded-full bg-rose-500/40" />
          )}
          <button
            onClick={sosState === 'idle' ? triggerSos : resetSos}
            className={`relative flex h-36 w-36 flex-col items-center justify-center rounded-full border-4 font-bold text-white shadow-2xl transition ${
              sosState === 'sent'
                ? 'border-emerald-400 bg-emerald-600'
                : sosState === 'preparing'
                  ? 'border-amber-300 bg-rose-600 scale-95'
                  : 'border-rose-400/70 bg-rose-600 hover:bg-rose-500'
            }`}
          >
            {sosState === 'idle' && (
              <>
                <ShieldAlert className="h-10 w-10 mb-1" />
                <span className="text-xl tracking-wide">SOS</span>
                <span className="text-[10px] font-medium text-rose-100">Tap to Activate</span>
              </>
            )}
            {sosState === 'preparing' && (
              <>
                <span className="text-4xl">{countdown}</span>
                <span className="text-[11px] font-medium text-rose-100">Tap to Cancel</span>
              </>
            )}
            {sosState === 'sent' && (
              <>
                <CheckCircle2 className="h-10 w-10 mb-1" />
                <span className="text-sm">ALERT SENT</span>
                <span className="text-[10px] text-emerald-100">Tap to Reset</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setLowConnectivity((v) => !v)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
              lowConnectivity
                ? 'border-amber-500/60 bg-amber-500/15 text-amber-200'
                : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-600'
            }`}
          >
            {lowConnectivity ? 'Disable Fallback Mode' : 'Simulate Low Connectivity'}
          </button>
        </div>

        <p className="mt-4 max-w-sm text-xs text-slate-400">
          Paper Benchmark: Prototype successfully dispatched alerts in <strong className="text-slate-200">97.4%</strong> of test scenarios with an average preparation time of <strong className="text-slate-200">2.8 s</strong>.
        </p>
      </div>

      {/* Alert Packet Preview & Nearby Help Points */}
      <div className="space-y-4 lg:col-span-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <Clock className="h-4 w-4 text-blue-400" />
            Emergency Dispatch Payload Preview
          </h3>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-3.5 text-[11px] leading-relaxed text-emerald-300">
{`{
  "event": "GUARDIANPATH_SOS_ALERT",
  "status": "${sosState === 'sent' ? 'DISPATCHED' : sosState === 'preparing' ? 'PREPARING' : 'STANDBY'}",
  "channel": "${lowConnectivity ? 'SMS_FALLBACK_COMPACT_QUEUE' : 'HTTPS_LIVE_LOCATION'}",
  "userProfile": "${activeProfile?.label || 'General'}",
  "activeRoute": "${activeRoute?.name || 'Coastal ECR Link Route'}",
  "coordinates": { "lat": 12.9010, "lng": 80.2279 },
  "preparationTimeSec": ${prepTime ?? 2.8},
  "timestamp": "${timestamp}"
}`}
          </pre>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <MapPin className="h-4 w-4 text-sky-400" />
            Nearby Emergency Help Points
          </h3>
          <div className="mt-3 space-y-2">
            {HELP_POINTS.map((hp) => (
              <div
                key={hp.id}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <p className="font-semibold text-slate-100">{hp.name}</p>
                  <p className="text-[11px] text-slate-400">
                    {hp.type} · {hp.distance} away
                  </p>
                </div>
                <a
                  href={`tel:${hp.phone}`}
                  className="inline-flex items-center gap-1 rounded-lg bg-sky-500/15 px-2.5 py-1 font-medium text-sky-300 hover:bg-sky-500/25"
                >
                  <PhoneCall className="h-3 w-3" />
                  {hp.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
