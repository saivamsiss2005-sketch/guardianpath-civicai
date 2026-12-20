export const USER_PROFILES = [
  {
    id: 'general',
    label: 'General',
    shortLabel: 'General',
    description: 'Balanced safety, accessibility, travel time, and data confidence.',
    weights: { safety: 0.32, accessibility: 0.23, time: 0.30, confidence: 0.15 },
    color: '#3b82f6',
  },
  {
    id: 'women',
    label: 'Women Safety',
    shortLabel: 'Women Safety',
    description: 'Prioritizes well-lit streets, crowd activity, low isolation, and nearby help points.',
    weights: { safety: 0.52, accessibility: 0.14, time: 0.18, confidence: 0.16 },
    color: '#ec4899',
  },
  {
    id: 'wheelchair',
    label: 'Wheelchair',
    shortLabel: 'Wheelchair',
    description: 'Avoids stairs, broken footpaths, steep slopes, and prioritizes curb ramps.',
    weights: { safety: 0.22, accessibility: 0.55, time: 0.10, confidence: 0.13 },
    color: '#10b981',
  },
  {
    id: 'blind',
    label: 'Blind User',
    shortLabel: 'Blind User',
    description: 'Prioritizes tactile paving, audio crossings, low obstacle density, and clear edges.',
    weights: { safety: 0.30, accessibility: 0.45, time: 0.12, confidence: 0.13 },
    color: '#f59e0b',
  },
  {
    id: 'elderly',
    label: 'Elderly',
    shortLabel: 'Elderly',
    description: 'Emphasizes smooth surfaces, seating/rest points, low crowd stress, and safe crossings.',
    weights: { safety: 0.34, accessibility: 0.38, time: 0.15, confidence: 0.13 },
    color: '#8b5cf6',
  },
];

export const MAP_NODES = [
  { id: 'sathyabama', name: 'Sathyabama University', x: 140, y: 420, zone: 'OMR', lat: 12.8732, lng: 80.2219 },
  { id: 'semmancheri', name: 'Semmancheri Gate', x: 245, y: 390, zone: 'OMR', lat: 12.8671, lng: 80.2275 },
  { id: 'sholinganallur', name: 'Sholinganallur Jn', x: 350, y: 300, zone: 'OMR', lat: 12.9010, lng: 80.2279 },
  { id: 'karapakkam', name: 'Karapakkam', x: 465, y: 245, zone: 'OMR', lat: 12.9196, lng: 80.2300 },
  { id: 'thoraipakkam', name: 'Thoraipakkam', x: 560, y: 175, zone: 'OMR', lat: 12.9416, lng: 80.2362 },
  { id: 'perungudi', name: 'Perungudi Station', x: 645, y: 125, zone: 'OMR', lat: 12.9654, lng: 80.2461 },
  { id: 'adyar', name: 'Adyar Bus Depot', x: 755, y: 95, zone: 'South Chennai', lat: 13.0012, lng: 80.2565 },
  { id: 'medavakkam', name: 'Medavakkam Rd', x: 270, y: 225, zone: 'Suburb', lat: 12.9171, lng: 80.1923 },
  { id: 'velachery', name: 'Velachery Bypass', x: 495, y: 115, zone: 'South Chennai', lat: 12.9815, lng: 80.2180 },
  { id: 'guindy', name: 'Guindy Metro', x: 685, y: 230, zone: 'Central', lat: 13.0067, lng: 80.2206 },
  { id: 'ecr_link', name: 'ECR Link Road', x: 560, y: 345, zone: 'Coastal', lat: 12.9102, lng: 80.2512 },
  { id: 'thiruvanmiyur', name: 'Thiruvanmiyur', x: 730, y: 325, zone: 'Coastal', lat: 12.9830, lng: 80.2594 },
];

export const MAP_SEGMENTS = [
  { id: 'seg1', from: 'sathyabama', to: 'semmancheri', distanceKm: 1.2, timeMin: 14, lighting: 88, crowd: 76, ramps: true, stairs: false, sidewalkQuality: 84, incidents: 0, daysSinceSafetyUpdate: 3, daysSinceAccessUpdate: 8 },
  { id: 'seg2', from: 'semmancheri', to: 'sholinganallur', distanceKm: 2.1, timeMin: 24, lighting: 64, crowd: 52, ramps: false, stairs: true, sidewalkQuality: 58, incidents: 2, daysSinceSafetyUpdate: 11, daysSinceAccessUpdate: 12 },
  { id: 'seg3', from: 'semmancheri', to: 'medavakkam', distanceKm: 2.4, timeMin: 27, lighting: 90, crowd: 82, ramps: true, stairs: false, sidewalkQuality: 88, incidents: 0, daysSinceSafetyUpdate: 2, daysSinceAccessUpdate: 5 },
  { id: 'seg4', from: 'medavakkam', to: 'velachery', distanceKm: 2.7, timeMin: 30, lighting: 86, crowd: 85, ramps: true, stairs: false, sidewalkQuality: 89, incidents: 0, daysSinceSafetyUpdate: 4, daysSinceAccessUpdate: 7 },
  { id: 'seg5', from: 'sholinganallur', to: 'karapakkam', distanceKm: 1.9, timeMin: 21, lighting: 56, crowd: 44, ramps: false, stairs: false, sidewalkQuality: 49, incidents: 3, daysSinceSafetyUpdate: 16, daysSinceAccessUpdate: 19 },
  { id: 'seg6', from: 'sholinganallur', to: 'ecr_link', distanceKm: 2.2, timeMin: 25, lighting: 91, crowd: 79, ramps: true, stairs: false, sidewalkQuality: 92, incidents: 0, daysSinceSafetyUpdate: 2, daysSinceAccessUpdate: 6 },
  { id: 'seg7', from: 'ecr_link', to: 'thiruvanmiyur', distanceKm: 2.1, timeMin: 24, lighting: 89, crowd: 84, ramps: true, stairs: false, sidewalkQuality: 87, incidents: 0, daysSinceSafetyUpdate: 3, daysSinceAccessUpdate: 9 },
  { id: 'seg8', from: 'karapakkam', to: 'thoraipakkam', distanceKm: 1.8, timeMin: 20, lighting: 62, crowd: 55, ramps: false, stairs: true, sidewalkQuality: 54, incidents: 2, daysSinceSafetyUpdate: 9, daysSinceAccessUpdate: 15 },
  { id: 'seg9', from: 'thoraipakkam', to: 'perungudi', distanceKm: 1.6, timeMin: 18, lighting: 78, crowd: 72, ramps: true, stairs: false, sidewalkQuality: 76, incidents: 1, daysSinceSafetyUpdate: 5, daysSinceAccessUpdate: 10 },
  { id: 'seg10', from: 'perungudi', to: 'adyar', distanceKm: 1.9, timeMin: 22, lighting: 85, crowd: 83, ramps: true, stairs: false, sidewalkQuality: 86, incidents: 0, daysSinceSafetyUpdate: 2, daysSinceAccessUpdate: 4 },
  { id: 'seg11', from: 'velachery', to: 'adyar', distanceKm: 2.8, timeMin: 31, lighting: 92, crowd: 90, ramps: true, stairs: false, sidewalkQuality: 91, incidents: 0, daysSinceSafetyUpdate: 1, daysSinceAccessUpdate: 3 },
  { id: 'seg12', from: 'thiruvanmiyur', to: 'adyar', distanceKm: 1.7, timeMin: 19, lighting: 93, crowd: 88, ramps: true, stairs: false, sidewalkQuality: 90, incidents: 0, daysSinceSafetyUpdate: 2, daysSinceAccessUpdate: 5 },
  { id: 'seg13', from: 'ecr_link', to: 'guindy', distanceKm: 2.5, timeMin: 28, lighting: 74, crowd: 66, ramps: true, stairs: false, sidewalkQuality: 72, incidents: 1, daysSinceSafetyUpdate: 7, daysSinceAccessUpdate: 11 },
  { id: 'seg14', from: 'guindy', to: 'adyar', distanceKm: 1.8, timeMin: 20, lighting: 82, crowd: 80, ramps: true, stairs: false, sidewalkQuality: 81, incidents: 0, daysSinceSafetyUpdate: 4, daysSinceAccessUpdate: 6 },
];

export const HELP_POINTS = [
  { id: 'hp1', name: 'Sathyabama Security Booth', type: 'Safe Zone', x: 165, y: 405, distance: '0.3 km', phone: '044-24503150' },
  { id: 'hp2', name: 'Sholinganallur Police Station', type: 'Police', x: 372, y: 278, distance: '1.1 km', phone: '100' },
  { id: 'hp3', name: 'Gleneagles Global Health City', type: 'Hospital', x: 295, y: 205, distance: '1.6 km', phone: '108' },
  { id: 'hp4', name: 'Thoraipakkam Patrol Post', type: 'Police', x: 545, y: 155, distance: '1.9 km', phone: '100' },
  { id: 'hp5', name: 'Adyar Women Help Desk (24/7)', type: 'Safe Zone', x: 728, y: 118, distance: '0.8 km', phone: '181' },
  { id: 'hp6', name: 'Fortis Malar Hospital', type: 'Hospital', x: 742, y: 295, distance: '1.4 km', phone: '108' },
];

export const INITIAL_REPORTS = [
  {
    id: 'RPT-1041',
    segmentId: 'seg5',
    location: 'Karapakkam Main Footpath',
    category: 'Pothole',
    severity: 'High',
    description: 'Deep water-filled pothole right next to the bus bay causing pedestrians to step onto the highway.',
    daysAgo: 2,
    clusterCount: 6,
    confidence: 0.94,
    status: 'Pending',
    x: 420,
    y: 268,
    source: 'CV + Crowd Verified',
  },
  {
    id: 'RPT-1042',
    segmentId: 'seg2',
    location: 'Semmancheri Pedestrian Overpass',
    category: 'Stairs',
    severity: 'High',
    description: 'Steep stairway with no wheelchair ramp or tactile warning strip at the southern crossing.',
    daysAgo: 5,
    clusterCount: 4,
    confidence: 0.91,
    status: 'In Progress',
    x: 298,
    y: 345,
    source: 'Crowd Report',
  },
  {
    id: 'RPT-1043',
    segmentId: 'seg8',
    location: 'Thoraipakkam Metro Stretch',
    category: 'Blocked Path',
    severity: 'Medium',
    description: 'Construction barricades blocking 70% of sidewalk width; poor evening visibility.',
    daysAgo: 4,
    clusterCount: 5,
    confidence: 0.89,
    status: 'Pending',
    x: 512,
    y: 210,
    source: 'CV + Crowd Verified',
  },
  {
    id: 'RPT-1044',
    segmentId: 'seg5',
    location: 'Karapakkam Service Lane',
    category: 'Damaged Footpath',
    severity: 'High',
    description: 'Broken slabs and missing drain cover along 30m stretch; risky for blind and elderly pedestrians.',
    daysAgo: 1,
    clusterCount: 8,
    confidence: 0.95,
    status: 'Pending',
    x: 445,
    y: 256,
    source: 'CV Detection',
  },
  {
    id: 'RPT-1045',
    segmentId: 'seg9',
    location: 'Perungudi Link Corner',
    category: 'Poor Lighting',
    severity: 'Medium',
    description: 'Three consecutive streetlights out after 7:30 PM near the transit stop.',
    daysAgo: 6,
    clusterCount: 3,
    confidence: 0.84,
    status: 'In Progress',
    x: 602,
    y: 148,
    source: 'Crowd Report',
  },
];

// Exact metrics from the IEEE paper (Table 1 / Figure 2)
export const PAPER_ROUTE_METRICS = [
  { profile: 'General', baselineSafety: 71.8, gpSafety: 87.6, baselineAccess: 74.2, gpAccess: 86.9, timeIncrease: 6.4 },
  { profile: 'Women Safety', baselineSafety: 68.4, gpSafety: 93.1, baselineAccess: 72.6, gpAccess: 84.7, timeIncrease: 8.7 },
  { profile: 'Wheelchair', baselineSafety: 59.3, gpSafety: 89.8, baselineAccess: 52.7, gpAccess: 91.4, timeIncrease: 11.6 },
  { profile: 'Blind User', baselineSafety: 63.7, gpSafety: 88.5, baselineAccess: 58.9, gpAccess: 87.6, timeIncrease: 9.8 },
  { profile: 'Elderly', baselineSafety: 66.2, gpSafety: 90.2, baselineAccess: 65.4, gpAccess: 89.3, timeIncrease: 8.1 },
];

// Exact metrics from the IEEE paper (Table 2 / Figure 3)
export const PAPER_HAZARD_METRICS = [
  { category: 'Pothole', precision: 93.6, recall: 91.8, f1: 92.7, accuracy: 93.2 },
  { category: 'Stairs', precision: 90.8, recall: 88.9, f1: 89.8, accuracy: 90.5 },
  { category: 'Blocked Path', precision: 91.2, recall: 88.5, f1: 89.8, accuracy: 90.7 },
  { category: 'Damaged Footpath', precision: 89.7, recall: 87.6, f1: 88.6, accuracy: 89.9 },
  { category: 'Civic Report Overall', precision: 91.3, recall: 89.2, f1: 90.2, accuracy: 91.5 },
];

// Confidence decay over 30 days matching Figure 4 (Safety: 0.95 -> 0.28, ~0.50 at day 14; Access: 0.90 -> 0.46)
export const PAPER_CONFIDENCE_DECAY = Array.from({ length: 7 }, (_, i) => {
  const days = i * 5;
  const safety = +(0.95 * Math.exp(-0.0407 * days)).toFixed(2);
  const accessibility = +(0.90 * Math.exp(-0.0224 * days)).toFixed(2);
  return { days, safety, accessibility, threshold: 0.50 };
});

export const SAMPLE_CV_SCENARIOS = [
  {
    id: 'pothole',
    title: 'Road Surface — Pothole Detected',
    detectedClass: 'Pothole',
    confidence: 0.936,
    severity: 'High',
    box: { x: 26, y: 48, w: 46, h: 32 },
    recommendation: 'Avoid curb lane and route pedestrians to elevated footpath; flag for municipal patching.',
  },
  {
    id: 'stairs',
    title: 'Overpass Entry — Stairs (No Ramp)',
    detectedClass: 'Stairs',
    confidence: 0.908,
    severity: 'High',
    box: { x: 18, y: 28, w: 62, h: 48 },
    recommendation: 'Auto-penalize segment for Wheelchair and Elderly profiles; recommend signalized ground crossing.',
  },
  {
    id: 'blocked',
    title: 'Sidewalk — Blocked Path',
    detectedClass: 'Blocked Path',
    confidence: 0.912,
    severity: 'Medium',
    box: { x: 32, y: 30, w: 48, h: 44 },
    recommendation: 'Alert Blind and General users of obstruction; cluster with nearby citizen reports.',
  },
  {
    id: 'footpath',
    title: 'Pedestrian Strip — Damaged Footpath',
    detectedClass: 'Damaged Footpath',
    confidence: 0.897,
    severity: 'High',
    box: { x: 15, y: 52, w: 68, h: 30 },
    recommendation: 'Lower accessibility score and route vulnerable profiles via adjacent smooth corridor.',
  },
];
