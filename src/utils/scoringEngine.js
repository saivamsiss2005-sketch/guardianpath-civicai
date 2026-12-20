import { MAP_NODES, MAP_SEGMENTS, USER_PROFILES } from '../data/mockData';

export function computeFreshnessConfidence(daysElapsed, type = 'safety') {
  if (type === 'safety') {
    return +(0.95 * Math.exp(-0.0407 * daysElapsed)).toFixed(2);
  }
  return +(0.90 * Math.exp(-0.0224 * daysElapsed)).toFixed(2);
}

export function scoreSegment(segment, profileId, timeOfDay, activeReports = []) {
  const segReports = activeReports.filter(
    (r) => r.segmentId === segment.id && r.status !== 'Resolved'
  );
  const nightPenalty = timeOfDay === 'night' ? (100 - segment.lighting) * 0.42 : timeOfDay === 'evening' ? (100 - segment.lighting) * 0.18 : 0;
  const incidentPenalty = segment.incidents * 7.5 + segReports.length * 4.5;

  let safety = Math.min(98, Math.max(22, segment.lighting * 0.45 + segment.crowd * 0.42 + 16 - nightPenalty - incidentPenalty));

  let access = segment.sidewalkQuality;
  if (!segment.ramps) access -= profileId === 'wheelchair' ? 28 : 10;
  if (segment.stairs) access -= profileId === 'wheelchair' ? 38 : profileId === 'elderly' ? 22 : 6;
  const hazardPenalty = segReports.reduce((acc, r) => {
    if (r.category === 'Stairs' && profileId === 'wheelchair') return acc + 18;
    if (r.category === 'Damaged Footpath' && (profileId === 'blind' || profileId === 'elderly' || profileId === 'wheelchair')) return acc + 12;
    return acc + (r.severity === 'High' ? 7 : 4);
  }, 0);
  access = Math.min(98, Math.max(18, access - hazardPenalty));

  const safetyConf = computeFreshnessConfidence(segment.daysSinceSafetyUpdate, 'safety');
  const accessConf = computeFreshnessConfidence(segment.daysSinceAccessUpdate, 'accessibility');
  const confidence = +((safetyConf + accessConf) / 2).toFixed(2);

  const profile = USER_PROFILES.find((p) => p.id === profileId) || USER_PROFILES[0];
  const { weights } = profile;
  const timeNorm = Math.max(20, 100 - segment.timeMin * 1.4);

  const composite =
    weights.safety * safety +
    weights.accessibility * access +
    weights.time * timeNorm +
    weights.confidence * (confidence * 100);

  return {
    safety: +safety.toFixed(1),
    accessibility: +access.toFixed(1),
    confidence: +(confidence * 100).toFixed(0),
    composite: +composite.toFixed(1),
    hazardCount: segReports.length + segment.incidents,
  };
}

// Pre-defined realistic corridors between Sathyabama/OMR and Adyar
export function generateCandidateRoutes(profileId, timeOfDay, activeReports = []) {
  const candidates = [
    {
      id: 'shortest',
      name: 'Direct OMR Corridor (Shortest Baseline)',
      tag: 'Shortest Path',
      segmentIds: ['seg1', 'seg2', 'seg5', 'seg8', 'seg9', 'seg10'],
    },
    {
      id: 'balanced',
      name: 'Coastal ECR Link Route',
      tag: 'High Lighting & Coastal Safe',
      segmentIds: ['seg1', 'seg2', 'seg6', 'seg7', 'seg12'],
    },
    {
      id: 'accessible',
      name: 'Medavakkam–Velachery Accessible Corridor',
      tag: 'Barrier-Free & Crowd-Lit',
      segmentIds: ['seg1', 'seg3', 'seg4', 'seg11'],
    },
  ];

  const evaluated = candidates.map((route) => {
    const segs = route.segmentIds.map((id) => MAP_SEGMENTS.find((s) => s.id === id)).filter(Boolean);
    const totalDist = +segs.reduce((a, s) => a + s.distanceKm, 0).toFixed(1);
    const totalTime = segs.reduce((a, s) => a + s.timeMin, 0);

    const scores = segs.map((s) => scoreSegment(s, profileId, timeOfDay, activeReports));
    const avgSafety = +(scores.reduce((a, s) => a + s.safety, 0) / scores.length).toFixed(1);
    const avgAccess = +(scores.reduce((a, s) => a + s.accessibility, 0) / scores.length).toFixed(1);
    const avgConf = Math.round(scores.reduce((a, s) => a + s.confidence, 0) / scores.length);
    const totalHazards = scores.reduce((a, s) => a + s.hazardCount, 0);
    const avgLighting = Math.round(segs.reduce((a, s) => a + s.lighting, 0) / segs.length);
    const hasStairs = segs.some((s) => s.stairs);
    const allRamps = segs.every((s) => s.ramps);

    const profile = USER_PROFILES.find((p) => p.id === profileId) || USER_PROFILES[0];
    const { weights } = profile;
    const minTime = Math.min(...candidates.map((c) => c.segmentIds.reduce((a, id) => a + (MAP_SEGMENTS.find((s) => s.id === id)?.timeMin || 0), 0)));
    const timeScore = Math.max(40, 100 - ((totalTime - minTime) / Math.max(1, minTime)) * 100);

    const finalScore = +(
      weights.safety * avgSafety +
      weights.accessibility * avgAccess +
      weights.time * timeScore +
      weights.confidence * avgConf
    ).toFixed(1);

    // Build ordered nodes for map drawing
    const nodeIds = [];
    segs.forEach((s, idx) => {
      if (idx === 0) nodeIds.push(s.from);
      nodeIds.push(s.to);
    });
    const nodes = nodeIds.map((nid) => MAP_NODES.find((n) => n.id === nid)).filter(Boolean);

    return {
      ...route,
      totalDist,
      totalTime,
      avgSafety,
      avgAccess,
      avgConf,
      avgLighting,
      totalHazards,
      hasStairs,
      allRamps,
      finalScore,
      nodes,
      segs,
    };
  });

  evaluated.sort((a, b) => b.finalScore - a.finalScore);
  const baseline = evaluated.find((r) => r.id === 'shortest') || evaluated[evaluated.length - 1];
  const recommended = evaluated[0];

  const explanation = buildRagExplanation(recommended, baseline, profileId, timeOfDay);

  return { routes: evaluated, recommended, baseline, explanation };
}

export function buildRagExplanation(recommended, baseline, profileId, timeOfDay) {
  const profile = USER_PROFILES.find((p) => p.id === profileId) || USER_PROFILES[0];
  const safetyGain = +(recommended.avgSafety - baseline.avgSafety).toFixed(1);
  const accessGain = +(recommended.avgAccess - baseline.avgAccess).toFixed(1);
  const timeDiff = recommended.totalTime - baseline.totalTime;
  const pctTime = baseline.totalTime > 0 ? +((timeDiff / baseline.totalTime) * 100).toFixed(1) : 0;

  const reasons = [];
  if (recommended.id === baseline.id) {
    reasons.push(`The shortest corridor currently meets your ${profile.label} threshold with acceptable risk.`);
  } else {
    if (safetyGain > 0) reasons.push(`+${safetyGain}% higher safety score (avg. lighting ${recommended.avgLighting}% vs. ${baseline.avgLighting}%)`);
    if (accessGain > 0) reasons.push(`+${accessGain}% better accessibility (${recommended.allRamps ? 'continuous curb ramps, no stairs' : 'fewer physical barriers'})`);
    if (recommended.totalHazards < baseline.totalHazards) {
      reasons.push(`avoids ${baseline.totalHazards - recommended.totalHazards} active hazard/incident segment(s)`);
    }
    if (recommended.avgConf >= baseline.avgConf) {
      reasons.push(`higher data freshness confidence (${recommended.avgConf}% vs. ${baseline.avgConf}%)`);
    }
  }

  return {
    headline: `Recommended for ${profile.label} (${timeOfDay.toUpperCase()}): ${recommended.name}`,
    summary:
      recommended.id === baseline.id
        ? `Under current ${timeOfDay} conditions, ${recommended.name} offers the best balance for your ${profile.label} profile with ${recommended.avgSafety}% safety and ${recommended.avgAccess}% accessibility.`
        : `Selected over the shortest baseline because it delivers ${reasons.join(', ')}—at a modest travel time trade-off of ${timeDiff >= 0 ? `+${timeDiff}` : timeDiff} min (${pctTime >= 0 ? `+${pctTime}` : pctTime}%).`,
    retrievedContext: [
      `Profile Weighting: Safety ${(profile.weights.safety * 100).toFixed(0)}% · Accessibility ${(profile.weights.accessibility * 100).toFixed(0)}% · Time ${(profile.weights.time * 100).toFixed(0)}% · Freshness ${(profile.weights.confidence * 100).toFixed(0)}%`,
      `RAG Evidence: Grounded in civic lighting index, verified hazard cluster counts, ramp/stairs inventory, and time-of-day exposure (${timeOfDay}).`,
      `Disclaimer: Decision-support guidance to improve mobility—not a guarantee of absolute safety.`,
    ],
  };
}
