/**
 * PenchGuard AI — demo data layer.
 *
 * All values here are SAMPLE data for the prototype. Every export is shaped
 * like a future FastAPI response so the UI can be switched to live endpoints
 * by replacing these constants with fetch calls (see src/data/api.ts).
 */

import trap1 from "@/assets/trap-1.jpg";
import trap2 from "@/assets/trap-2.jpg";
import trap3 from "@/assets/trap-3.jpg";
import blank1 from "@/assets/blank-1.jpg";

export const trapImages = [trap1, trap2, trap3];
export const blankImage = blank1;

export type Zone = "core" | "buffer" | "village-adjacent";
export type Severity = "critical" | "high" | "medium" | "resolved";

export const cycle = {
  id: "PENCH-AUG-2026",
  label: "Monitoring Cycle PENCH-AUG-2026",
  reserve: "Pench Tiger Reserve",
  region: "Nagpur Region, Maharashtra, India",
  lastRun: "18 Aug 2026 · 14:22 IST",
  lastSync: "Local database · 4 min ago",
  imagesProcessed: 48291,
  blankImages: 31842,
  relevantImages: 16449,
  tigers: 27,
  newIndividuals: 3,
  camerasActive: 176,
  camerasTotal: 184,
  alerts: 6,
  humanReviews: 23,
  processingHours: 5.4,
  storageSavedGb: 118.4,
};

export type Kpi = {
  key: string;
  label: string;
  value: string;
  hint: string;
  tone: "neutral" | "success" | "warning" | "critical";
  icon: string;
};

export const kpis: Kpi[] = [
  {
    key: "images",
    label: "Images Processed",
    value: "48,291",
    hint: "+12.4% from previous cycle",
    tone: "neutral",
    icon: "images",
  },
  {
    key: "blank",
    label: "Blank Images",
    value: "31,842",
    hint: "65.9% filtered",
    tone: "neutral",
    icon: "filter",
  },
  {
    key: "tigers",
    label: "Tigers Identified",
    value: "27",
    hint: "3 new individuals",
    tone: "success",
    icon: "paw",
  },
  {
    key: "stations",
    label: "Camera Stations",
    value: "184",
    hint: "176 active",
    tone: "neutral",
    icon: "camera",
  },
  {
    key: "alerts",
    label: "Active Alerts",
    value: "6",
    hint: "2 high priority",
    tone: "warning",
    icon: "alert",
  },
  {
    key: "reviews",
    label: "Human Reviews",
    value: "23",
    hint: "8 awaiting review",
    tone: "warning",
    icon: "review",
  },
];

export type Station = {
  id: string;
  x: number;
  y: number;
  zone: Zone;
  active: boolean;
  captures: number;
  status: "normal" | "attention" | "alert";
};

/** Coordinates are normalised 0-100 within the reserve map viewport. */
export const stations: Station[] = [
  { id: "ST-01", x: 30, y: 34, zone: "core", active: true, captures: 412, status: "normal" },
  { id: "ST-04", x: 41, y: 28, zone: "core", active: true, captures: 388, status: "normal" },
  { id: "ST-07", x: 50, y: 38, zone: "core", active: true, captures: 501, status: "normal" },
  { id: "ST-09", x: 36, y: 50, zone: "core", active: true, captures: 274, status: "normal" },
  { id: "ST-12", x: 58, y: 47, zone: "core", active: true, captures: 336, status: "attention" },
  { id: "ST-15", x: 46, y: 58, zone: "core", active: false, captures: 122, status: "normal" },
  { id: "ST-18", x: 68, y: 55, zone: "buffer", active: true, captures: 198, status: "attention" },
  { id: "ST-19", x: 24, y: 62, zone: "buffer", active: true, captures: 143, status: "attention" },
  { id: "ST-23", x: 72, y: 34, zone: "buffer", active: true, captures: 165, status: "normal" },
  { id: "ST-27", x: 62, y: 70, zone: "buffer", active: true, captures: 111, status: "normal" },
  { id: "ST-31", x: 18, y: 44, zone: "buffer", active: false, captures: 87, status: "normal" },
  {
    id: "ST-42",
    x: 79,
    y: 66,
    zone: "village-adjacent",
    active: true,
    captures: 34,
    status: "alert",
  },
  {
    id: "ST-44",
    x: 84,
    y: 48,
    zone: "village-adjacent",
    active: true,
    captures: 52,
    status: "normal",
  },
  { id: "ST-46", x: 30, y: 76, zone: "village-adjacent", active: true, captures: 61, status: "normal" },
];

export type Tiger = {
  id: string;
  name: string;
  sex: "Male" | "Female";
  status: "Active" | "Monitoring" | "Absent";
  captures: number;
  firstSeen: string;
  lastSeen: string;
  stationsUsed: string[];
  areaKm2: number;
  centroid: { x: number; y: number };
  historicCentroid: { x: number; y: number };
  zone: string;
  confidence: number;
  alert: string | null;
  path: string[];
  range: { x: number; y: number }[];
  image: string;
};

export const tigers: Tiger[] = [
  {
    id: "T-17",
    name: "Kolitmara Male",
    sex: "Male",
    status: "Active",
    captures: 84,
    firstSeen: "12 Nov 2023",
    lastSeen: "18 Aug 2026",
    stationsUsed: ["ST-01", "ST-04", "ST-07", "ST-12", "ST-18", "ST-42"],
    areaKm2: 62.4,
    centroid: { x: 58, y: 48 },
    historicCentroid: { x: 44, y: 38 },
    zone: "Core → Buffer",
    confidence: 92,
    alert: "Movement deviation detected",
    path: ["ST-01", "ST-04", "ST-07", "ST-12", "ST-18", "ST-42"],
    range: [
      { x: 28, y: 26 },
      { x: 56, y: 22 },
      { x: 74, y: 40 },
      { x: 82, y: 64 },
      { x: 60, y: 66 },
      { x: 33, y: 52 },
    ],
    image: trap2,
  },
  {
    id: "T-01",
    name: "Alikatta Female",
    sex: "Female",
    status: "Active",
    captures: 121,
    firstSeen: "04 Feb 2022",
    lastSeen: "17 Aug 2026",
    stationsUsed: ["ST-01", "ST-04", "ST-09", "ST-15"],
    areaKm2: 41.8,
    centroid: { x: 38, y: 40 },
    historicCentroid: { x: 39, y: 41 },
    zone: "Core",
    confidence: 96,
    alert: null,
    path: ["ST-09", "ST-01", "ST-04", "ST-15"],
    range: [
      { x: 26, y: 28 },
      { x: 48, y: 26 },
      { x: 52, y: 52 },
      { x: 32, y: 58 },
    ],
    image: trap3,
  },
  {
    id: "T-02",
    name: "Chhindimatta Male",
    sex: "Male",
    status: "Active",
    captures: 97,
    firstSeen: "22 Jun 2022",
    lastSeen: "16 Aug 2026",
    stationsUsed: ["ST-07", "ST-12", "ST-23"],
    areaKm2: 55.1,
    centroid: { x: 60, y: 40 },
    historicCentroid: { x: 58, y: 39 },
    zone: "Core",
    confidence: 94,
    alert: null,
    path: ["ST-07", "ST-12", "ST-23"],
    range: [
      { x: 48, y: 28 },
      { x: 76, y: 30 },
      { x: 70, y: 54 },
      { x: 50, y: 50 },
    ],
    image: trap1,
  },
  {
    id: "T-08",
    name: "Tuiya Female",
    sex: "Female",
    status: "Monitoring",
    captures: 63,
    firstSeen: "19 Mar 2024",
    lastSeen: "15 Aug 2026",
    stationsUsed: ["ST-09", "ST-19", "ST-31"],
    areaKm2: 37.2,
    centroid: { x: 26, y: 56 },
    historicCentroid: { x: 31, y: 50 },
    zone: "Core → Buffer",
    confidence: 87,
    alert: "New station detection",
    path: ["ST-09", "ST-31", "ST-19"],
    range: [
      { x: 16, y: 40 },
      { x: 38, y: 44 },
      { x: 34, y: 68 },
      { x: 18, y: 62 },
    ],
    image: trap3,
  },
  {
    id: "T-12",
    name: "Sillari Male",
    sex: "Male",
    status: "Absent",
    captures: 58,
    firstSeen: "07 Jan 2023",
    lastSeen: "21 Jul 2026",
    stationsUsed: ["ST-18", "ST-27"],
    areaKm2: 44.6,
    centroid: { x: 65, y: 62 },
    historicCentroid: { x: 64, y: 61 },
    zone: "Buffer",
    confidence: 89,
    alert: "Prolonged absence — 28 days",
    path: ["ST-18", "ST-27"],
    range: [
      { x: 54, y: 50 },
      { x: 76, y: 54 },
      { x: 72, y: 76 },
      { x: 56, y: 72 },
    ],
    image: trap1,
  },
  {
    id: "T-21",
    name: "Karmajhiri Female",
    sex: "Female",
    status: "Active",
    captures: 76,
    firstSeen: "30 Aug 2023",
    lastSeen: "18 Aug 2026",
    stationsUsed: ["ST-04", "ST-07", "ST-23", "ST-44"],
    areaKm2: 49.3,
    centroid: { x: 66, y: 38 },
    historicCentroid: { x: 63, y: 37 },
    zone: "Core",
    confidence: 91,
    alert: null,
    path: ["ST-04", "ST-07", "ST-23", "ST-44"],
    range: [
      { x: 44, y: 24 },
      { x: 82, y: 34 },
      { x: 74, y: 52 },
      { x: 48, y: 46 },
    ],
    image: trap2,
  },
];

export const tigerById = (id: string) => tigers.find((t) => t.id === id);

export type Alert = {
  id: string;
  type: string;
  severity: Severity;
  tiger: string;
  station: string;
  confidence: number;
  evidence: string;
  status: "Open" | "Investigating" | "Resolved";
  detected: string;
  whatChanged: string;
  whyMatters: string;
  evidenceDetail: string;
  surveyQuality: string;
  recommendation: string;
};

export const alerts: Alert[] = [
  {
    id: "ALT-2041",
    type: "Buffer Movement",
    severity: "critical",
    tiger: "T-17",
    station: "ST-42",
    confidence: 91,
    evidence: "3 independent captures",
    status: "Open",
    detected: "18 Aug 2026 · 03:12 IST",
    whatChanged:
      "T-17 was detected at a station not previously used during its established observation history.",
    whyMatters: "Station ST-42 is located within the buffer zone, adjacent to Kolitmara village.",
    evidenceDetail: "3 independent detections across 2 days, from 2 separate camera stations.",
    surveyQuality: "Camera coverage was active and unchanged during the observation period.",
    recommendation:
      "Review recent sightings and inspect buffer-zone activity with the local patrol team.",
  },
  {
    id: "ALT-2038",
    type: "New Station Detection",
    severity: "high",
    tiger: "T-08",
    station: "ST-19",
    confidence: 87,
    evidence: "2 independent captures",
    status: "Investigating",
    detected: "17 Aug 2026 · 21:48 IST",
    whatChanged: "T-08 appeared at ST-19, a station outside its recorded station set.",
    whyMatters: "Suggests a possible westward shift of the individual's used area.",
    evidenceDetail: "2 detections across 1 night, both with clear flank visibility.",
    surveyQuality: "ST-19 was newly reactivated this cycle — confidence adjusted downward.",
    recommendation: "Confirm with the next cycle before treating as an established range shift.",
  },
  {
    id: "ALT-2034",
    type: "Prolonged Absence",
    severity: "high",
    tiger: "T-12",
    station: "ST-18 (last)",
    confidence: 84,
    evidence: "No detections in 28 days",
    status: "Open",
    detected: "16 Aug 2026 · 09:05 IST",
    whatChanged: "No captures of T-12 for 28 days across all previously used stations.",
    whyMatters: "Absence exceeds this individual's historical maximum gap of 14 days.",
    evidenceDetail: "0 detections across 6 active stations within the recorded range.",
    surveyQuality: "Survey coverage adequate — all stations in range were operational.",
    recommendation: "Prioritise ground verification patrols in the Sillari buffer beat.",
  },
  {
    id: "ALT-2030",
    type: "Range Overlap",
    severity: "medium",
    tiger: "T-21",
    station: "ST-23",
    confidence: 76,
    evidence: "4 shared-station captures",
    status: "Open",
    detected: "15 Aug 2026 · 18:30 IST",
    whatChanged: "T-21 and T-02 recorded at the same station within a 6-hour window.",
    whyMatters: "Increased overlap may indicate territorial change in the eastern core.",
    evidenceDetail: "4 captures across 2 nights at ST-23.",
    surveyQuality: "Coverage stable; no station changes in the affected area.",
    recommendation: "Monitor for a further cycle; no immediate field action required.",
  },
  {
    id: "ALT-2028",
    type: "Village-Adjacent Activity",
    severity: "medium",
    tiger: "T-17",
    station: "ST-44",
    confidence: 71,
    evidence: "1 capture",
    status: "Open",
    detected: "14 Aug 2026 · 02:15 IST",
    whatChanged: "Single detection recorded at a village-adjacent station after dark.",
    whyMatters: "Village-adjacent detections are tracked for community safety awareness.",
    evidenceDetail: "1 detection, partial flank visibility.",
    surveyQuality: "Coverage adequate; single-capture evidence limits confidence.",
    recommendation: "Log for awareness. Escalate only if repeat detections occur.",
  },
  {
    id: "ALT-2019",
    type: "Buffer Movement",
    severity: "resolved",
    tiger: "T-02",
    station: "ST-27",
    confidence: 82,
    evidence: "2 captures",
    status: "Resolved",
    detected: "06 Aug 2026 · 23:41 IST",
    whatChanged: "T-02 detected once in the southern buffer.",
    whyMatters: "Verified as a seasonal water-source movement by the range officer.",
    evidenceDetail: "2 detections at ST-27, confirmed by field staff.",
    surveyQuality: "Coverage adequate.",
    recommendation: "Closed — normal seasonal movement.",
  },
];

export const pipelineStages = [
  { key: "ingest", label: "Ingest", detail: "10,000 files read from SD card", status: "done" },
  { key: "validate", label: "Validate", detail: "EXIF + integrity check", status: "done" },
  { key: "blank", label: "Blank Detection", detail: "3,842 quarantined", status: "done" },
  { key: "subject", label: "Subject Detection", detail: "Species + human filtering", status: "active" },
  { key: "identify", label: "Tiger Identification", detail: "Stripe similarity matching", status: "pending" },
  { key: "database", label: "Database Update", detail: "Individual history write", status: "pending" },
] as const;

export const processingStats = [
  { label: "Images scanned", value: "6,421" },
  { label: "Blank detected", value: "3,842" },
  { label: "Relevant images", value: "2,579" },
  { label: "Tigers detected", value: "148" },
  { label: "Human detections", value: "12" },
  { label: "Review required", value: "23" },
  { label: "Processing time", value: "41m 18s" },
  { label: "Storage saved", value: "118.4 GB" },
];

export type QuarantineItem = {
  id: string;
  station: string;
  timestamp: string;
  confidence: number;
  reason: string;
};

export const quarantine: QuarantineItem[] = [
  { id: "IMG_04122", station: "ST-07", timestamp: "18 Aug 2026 · 02:14", confidence: 99.2, reason: "No motion subject detected" },
  { id: "IMG_04128", station: "ST-07", timestamp: "18 Aug 2026 · 02:16", confidence: 98.4, reason: "Vegetation movement only" },
  { id: "IMG_04211", station: "ST-12", timestamp: "18 Aug 2026 · 03:41", confidence: 96.1, reason: "Empty frame — wind trigger" },
  { id: "IMG_04390", station: "ST-19", timestamp: "18 Aug 2026 · 05:02", confidence: 94.8, reason: "Low contrast, no subject" },
  { id: "IMG_04512", station: "ST-04", timestamp: "18 Aug 2026 · 06:55", confidence: 92.3, reason: "Shadow-only trigger" },
  { id: "IMG_04688", station: "ST-23", timestamp: "18 Aug 2026 · 08:20", confidence: 88.7, reason: "Partial subject — below threshold" },
];

export const reviewQueue = [
  {
    id: "REV-0142",
    image: trap1,
    station: "ST-42",
    timestamp: "18 Aug 2026 · 03:12",
    predicted: "T-17",
    confidence: 61,
    alternatives: [
      { id: "T-21", score: 58 },
      { id: "T-08", score: 44 },
    ],
  },
  {
    id: "REV-0143",
    image: trap3,
    station: "ST-19",
    timestamp: "17 Aug 2026 · 21:48",
    predicted: "T-08",
    confidence: 66,
    alternatives: [
      { id: "T-01", score: 51 },
      { id: "T-12", score: 39 },
    ],
  },
  {
    id: "REV-0144",
    image: trap2,
    station: "ST-23",
    timestamp: "15 Aug 2026 · 18:30",
    predicted: "T-21",
    confidence: 58,
    alternatives: [
      { id: "T-02", score: 55 },
      { id: "T-17", score: 33 },
    ],
  },
];

export const matchCandidates = [
  { id: "T-17", score: 92 },
  { id: "T-21", score: 48 },
  { id: "T-08", score: 31 },
];

export const movementTimeline = [
  { station: "ST-01", zone: "Core", date: "02 Aug 2026", captures: 6, distance: "—" },
  { station: "ST-04", zone: "Core", date: "05 Aug 2026", captures: 4, distance: "4.2 km" },
  { station: "ST-07", zone: "Core", date: "09 Aug 2026", captures: 7, distance: "3.8 km" },
  { station: "ST-12", zone: "Core", date: "13 Aug 2026", captures: 3, distance: "5.1 km" },
  { station: "ST-18", zone: "Buffer", date: "16 Aug 2026", captures: 2, distance: "6.4 km" },
  { station: "ST-42", zone: "Village-adjacent", date: "18 Aug 2026", captures: 3, distance: "7.9 km" },
];

export const captureTrend = [
  { month: "Mar", captures: 96, blanks: 2210 },
  { month: "Apr", captures: 118, blanks: 2480 },
  { month: "May", captures: 141, blanks: 2870 },
  { month: "Jun", captures: 133, blanks: 3120 },
  { month: "Jul", captures: 162, blanks: 3390 },
  { month: "Aug", captures: 184, blanks: 3842 },
];

export const stationUsage = [
  { station: "ST-01", visits: 18 },
  { station: "ST-04", visits: 14 },
  { station: "ST-07", visits: 21 },
  { station: "ST-12", visits: 11 },
  { station: "ST-18", visits: 7 },
  { station: "ST-42", visits: 3 },
];

export const zoneSplit = [
  { zone: "Core", value: 68 },
  { zone: "Buffer", value: 26 },
  { zone: "Village-adjacent", value: 6 },
];

export const surveyEffort = {
  activeCameras: 176,
  totalCameras: 184,
  coverage: 95.6,
  newCameras: 8,
  inactiveCameras: 8,
  reliability: [
    { label: "High confidence", value: 78, tone: "success" as const },
    { label: "Reduced confidence", value: 15, tone: "warning" as const },
    { label: "Suppressed", value: 7, tone: "muted" as const },
  ],
};

export const systemHealth = {
  cpu: 46,
  ram: 61,
  storageUsed: 28,
  queue: 3,
  lastRun: "18 Aug 2026 · 14:22 IST",
  services: [
    { name: "AI Engine", state: "Operational", detail: "YOLO detector + stripe matcher loaded" },
    { name: "Database", state: "Operational", detail: "Local SQLite · 412 MB" },
    { name: "Offline Mode", state: "Active", detail: "No outbound network calls" },
    { name: "Processing Queue", state: "Idle", detail: "3 batches pending" },
  ],
};

export const auditTrail = [
  { at: "18 Aug 2026 · 15:02", actor: "R. Deshmukh (Range Officer)", action: "Confirmed identity T-17 on REV-0139" },
  { at: "18 Aug 2026 · 14:40", actor: "System", action: "Alert ALT-2041 raised — buffer movement, 91% confidence" },
  { at: "18 Aug 2026 · 14:22", actor: "System", action: "Monitoring cycle PENCH-AUG-2026 processing completed" },
  { at: "17 Aug 2026 · 19:11", actor: "S. Meshram (Researcher)", action: "Restored 4 images from quarantine (ST-19)" },
  { at: "17 Aug 2026 · 18:02", actor: "S. Meshram (Researcher)", action: "Created new individual T-27" },
];

export const reportTypes = [
  { id: "activity", name: "Tiger Activity Report", detail: "Per-individual captures, stations and activity windows." },
  { id: "occupancy", name: "Occupancy Report", detail: "Station-level occupancy and estimated occupied area." },
  { id: "deviation", name: "Movement Deviation Report", detail: "Range shifts, new stations and deviation confidence." },
  { id: "processing", name: "Camera Trap Processing Report", detail: "Ingest, blank filtering and triage throughput." },
  { id: "review", name: "Human Review Report", detail: "Review decisions, corrections and audit records." },
  { id: "cycle", name: "Full Monitoring Cycle Report", detail: "Complete summary of cycle PENCH-AUG-2026." },
];
