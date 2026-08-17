/**
 * PenchGuard AI — Tiger Behaviour & Condition Intelligence demo data.
 *
 * SAMPLE data shaped like a future FastAPI response. Every record separates
 * OBSERVED facts (what the detector measured) from AI INTERPRETATION
 * (a non-diagnostic estimate) and always carries a confidence score.
 */

import trap1 from "@/assets/trap-1.jpg";
import trap2 from "@/assets/trap-2.jpg";
import trap3 from "@/assets/trap-3.jpg";

export const AI_DISCLAIMER =
  "This is an AI-assisted behavioural estimate, not a definitive assessment of emotion or health.";

export type BehaviourState = "routine" | "attentive" | "deviation" | "insufficient";

export type ReviewDecision =
  | "Pending"
  | "Confirmed"
  | "Dismissed"
  | "Needs Field Verification"
  | "Insufficient Evidence";

export type DataQuality = "Good" | "Moderate" | "Poor";

export type BehaviourObservation = {
  id: string;
  tigerId: string;
  tigerName: string;
  station: string;
  timestamp: string;
  gps: string;
  image: string;
  detectionConfidence: number;
  imageQuality: DataQuality;
  bodyVisibility: number;
  faceVisibility: number;
  /** Section 3 — body posture analysis. */
  posture: {
    label: string;
    confidence: number;
    observed: string[];
    sufficient: boolean;
  };
  /** Section 4 — visible facial-cue analysis (never labelled as emotion). */
  facialCues: {
    observed: string[];
    interpretation: string;
    confidence: number;
    sufficient: boolean;
  };
  /** Section 5 — visible anomaly flagging (never a diagnosis). */
  anomaly: {
    observation: string;
    confidence: number;
    action: string;
  } | null;
  /** Section 6 — combined behaviour classification. */
  behaviour: {
    state: BehaviourState;
    label: string;
    confidence: number;
    reason: string;
  };
  /** Section 9 — evidence-first design. */
  evidence: string[];
  context: string;
  /** Section 7 — temporal analysis across previous sightings. */
  temporal: {
    previous: string;
    current: string;
    change: string;
    confidence: number;
    observationsCompared: number;
  } | null;
  /** Section 10 — previous-vs-current comparison. */
  comparison: {
    previousImage: string;
    previousLabel: string;
    previousDate: string;
    changeLevel: "None" | "Low" | "Moderate" | "High";
  } | null;
  /** Section 13 — human-in-the-loop. */
  review: {
    decision: ReviewDecision;
    officer: string | null;
    at: string | null;
  };
  /** Section 8 — officer-facing alert generated from this observation. */
  alert: {
    title: string;
    severity: "critical" | "high" | "medium";
    recommendation: string;
  } | null;
};

export const stateMeta: Record<
  BehaviourState,
  { label: string; tone: "success" | "info" | "warning" | "muted"; blurb: string }
> = {
  routine: {
    label: "Normal / Routine Activity",
    tone: "success",
    blurb: "Walking, resting or routine movement consistent with recorded history.",
  },
  attentive: {
    label: "Attentive / Alert",
    tone: "info",
    blurb: "Multiple visible signals suggest attention directed toward a stimulus.",
  },
  deviation: {
    label: "Possible Distress / Unusual State",
    tone: "warning",
    blurb: "Flagged only when several observable signals support it. Requires verification.",
  },
  insufficient: {
    label: "Insufficient Evidence",
    tone: "muted",
    blurb: "Image quality or visibility too limited for a behavioural estimate.",
  },
};

export const behaviourObservations: BehaviourObservation[] = [
  {
    id: "BOB-3041",
    tigerId: "T-17",
    tigerName: "Kolitmara Male",
    station: "ST-42",
    timestamp: "18 Aug 2026 · 06:42 IST",
    gps: "21.6412° N, 79.3128° E",
    image: trap2,
    detectionConfidence: 96,
    imageQuality: "Good",
    bodyVisibility: 92,
    faceVisibility: 74,
    posture: {
      label: "Standing / Alert",
      confidence: 84,
      observed: [
        "Full body within frame, side-on to camera",
        "Weight shifted onto forelimbs, hindquarters lowered",
        "Right rear limb held slightly off the ground",
        "Tail held low, no visible lashing",
      ],
      sufficient: true,
    },
    facialCues: {
      observed: [
        "Head oriented toward camera",
        "Ears appear forward",
        "Both eyes visible, open",
        "Mouth closed",
      ],
      interpretation: "Possible attentive / alert state",
      confidence: 72,
      sufficient: true,
    },
    anomaly: {
      observation: "Possible abnormal gait in the right rear leg.",
      confidence: 68,
      action: "Request field verification.",
    },
    behaviour: {
      state: "deviation",
      label: "Possible Distress / Unusual State",
      confidence: 78,
      reason:
        "Repeated unusual hind-limb posture across 4 recent detections, combined with an adequate-quality capture and clear body visibility.",
    },
    evidence: [
      "Tiger detected (96% detection confidence)",
      "Body clearly visible — 92% of silhouette in frame",
      "Head orientation detected",
      "Posture deviation detected in right hind limb",
      "Similar observation found in 3 previous images",
      "Camera coverage at ST-42 active and unchanged",
    ],
    context: "Village-adjacent station, dawn capture, single animal, no other species in frame.",
    temporal: {
      previous: "Regular walking / resting activity",
      current: "Repeated unusual posture across 4 observations",
      change: "Potential behavioural deviation",
      confidence: 78,
      observationsCompared: 4,
    },
    comparison: {
      previousImage: trap1,
      previousLabel: "Routine movement",
      previousDate: "09 Aug 2026 · 21:14 IST",
      changeLevel: "Moderate",
    },
    review: { decision: "Pending", officer: null, at: null },
    alert: {
      title: "Behavioural Deviation",
      severity: "high",
      recommendation: "Field verification recommended.",
    },
  },
  {
    id: "BOB-3038",
    tigerId: "T-08",
    tigerName: "Tuiya Female",
    station: "ST-19",
    timestamp: "17 Aug 2026 · 21:48 IST",
    gps: "21.7024° N, 79.2210° E",
    image: trap3,
    detectionConfidence: 91,
    imageQuality: "Moderate",
    bodyVisibility: 68,
    faceVisibility: 55,
    posture: {
      label: "Walking",
      confidence: 79,
      observed: [
        "Diagonal limb pattern consistent with walking",
        "Head carried level with shoulders",
        "Tail held low and relaxed",
      ],
      sufficient: true,
    },
    facialCues: {
      observed: ["Head oriented away from camera", "Ear position partially obscured"],
      interpretation: "Face not sufficiently visible for a facial-cue estimate",
      confidence: 41,
      sufficient: false,
    },
    anomaly: null,
    behaviour: {
      state: "routine",
      label: "Normal / Routine Activity",
      confidence: 79,
      reason: "Gait and body carriage consistent with routine nocturnal movement.",
    },
    evidence: [
      "Tiger detected (91% detection confidence)",
      "Body partially visible — 68% of silhouette in frame",
      "Gait cycle identified across 2 consecutive frames",
      "No anomaly signals detected",
      "Consistent with 12 previous walking observations",
    ],
    context: "Buffer-zone trail, night capture with IR illumination, single animal.",
    temporal: {
      previous: "Regular walking activity along the ST-19 trail",
      current: "Walking, consistent carriage",
      change: "No significant change",
      confidence: 81,
      observationsCompared: 12,
    },
    comparison: null,
    review: { decision: "Confirmed", officer: "R. Deshmukh (Range Officer)", at: "18 Aug 2026 · 09:10" },
    alert: null,
  },
  {
    id: "BOB-3035",
    tigerId: "T-01",
    tigerName: "Alikatta Female",
    station: "ST-04",
    timestamp: "17 Aug 2026 · 16:05 IST",
    gps: "21.7440° N, 79.2884° E",
    image: trap3,
    detectionConfidence: 94,
    imageQuality: "Good",
    bodyVisibility: 88,
    faceVisibility: 81,
    posture: {
      label: "Resting",
      confidence: 88,
      observed: [
        "Body recumbent, flank on ground",
        "Head raised, limbs folded",
        "Tail extended, still",
      ],
      sufficient: true,
    },
    facialCues: {
      observed: ["Eyes partially closed", "Ears neutral / lateral", "Mouth closed"],
      interpretation: "Appears relaxed",
      confidence: 76,
      sufficient: true,
    },
    anomaly: null,
    behaviour: {
      state: "routine",
      label: "Normal / Routine Activity",
      confidence: 86,
      reason: "Resting posture with relaxed body carriage, consistent with afternoon inactivity.",
    },
    evidence: [
      "Tiger detected (94% detection confidence)",
      "Body clearly visible — 88% of silhouette in frame",
      "Facial region resolvable at 81% visibility",
      "No anomaly signals detected",
      "Matches 9 previous resting observations at this station",
    ],
    context: "Core-zone waterhole, daylight capture, no other animals in frame.",
    temporal: {
      previous: "Routine resting and waterhole use",
      current: "Resting",
      change: "No significant change",
      confidence: 84,
      observationsCompared: 9,
    },
    comparison: null,
    review: { decision: "Confirmed", officer: "S. Meshram (Researcher)", at: "17 Aug 2026 · 18:22" },
    alert: null,
  },
  {
    id: "BOB-3032",
    tigerId: "T-21",
    tigerName: "Karmajhiri Female",
    station: "ST-23",
    timestamp: "16 Aug 2026 · 05:31 IST",
    gps: "21.7690° N, 79.3502° E",
    image: trap2,
    detectionConfidence: 93,
    imageQuality: "Good",
    bodyVisibility: 84,
    faceVisibility: 79,
    posture: {
      label: "Standing / Alert",
      confidence: 82,
      observed: [
        "Body squared, all four limbs planted",
        "Head raised above shoulder line",
        "Tail held horizontal",
      ],
      sufficient: true,
    },
    facialCues: {
      observed: [
        "Head oriented toward the left of frame",
        "Ears appear forward and directed at the same bearing",
        "Eyes open",
      ],
      interpretation: "Possible attentive / alert state",
      confidence: 74,
      sufficient: true,
    },
    anomaly: null,
    behaviour: {
      state: "attentive",
      label: "Attentive / Alert",
      confidence: 77,
      reason:
        "Head and ear orientation align on a single bearing while the body is squared — multiple signals point to attention on an off-frame stimulus.",
    },
    evidence: [
      "Tiger detected (93% detection confidence)",
      "Body clearly visible — 84% of silhouette in frame",
      "Head orientation detected",
      "Ear orientation detected and consistent with head bearing",
      "No anomaly signals detected",
    ],
    context: "Core-zone ridge trail, dawn capture, sambar alarm sequence in adjacent frames.",
    temporal: {
      previous: "Routine movement between ST-07 and ST-23",
      current: "Attentive standing posture",
      change: "Within normal behavioural range",
      confidence: 72,
      observationsCompared: 6,
    },
    comparison: null,
    review: { decision: "Pending", officer: null, at: null },
    alert: null,
  },
  {
    id: "BOB-3029",
    tigerId: "T-12",
    tigerName: "Sillari Male",
    station: "ST-27",
    timestamp: "15 Aug 2026 · 23:12 IST",
    gps: "21.6188° N, 79.3011° E",
    image: trap1,
    detectionConfidence: 71,
    imageQuality: "Poor",
    bodyVisibility: 34,
    faceVisibility: 12,
    posture: {
      label: "Not determinable",
      confidence: 28,
      observed: [
        "Only hindquarters and tail base within frame",
        "Motion blur across the subject region",
      ],
      sufficient: false,
    },
    facialCues: {
      observed: ["Face outside frame"],
      interpretation: "Face not sufficiently visible",
      confidence: 0,
      sufficient: false,
    },
    anomaly: null,
    behaviour: {
      state: "insufficient",
      label: "Insufficient Evidence",
      confidence: 0,
      reason: "Tiger face outside frame and body visibility limited to 34% with motion blur.",
    },
    evidence: [
      "Tiger detected (71% detection confidence)",
      "Body visibility below the 60% analysis threshold",
      "Face not detected",
      "No behaviour estimate produced — alert generation suppressed",
    ],
    context: "Buffer-zone crossing, night capture, heavy motion blur.",
    temporal: null,
    comparison: null,
    review: { decision: "Insufficient Evidence", officer: "System", at: "16 Aug 2026 · 00:04" },
    alert: null,
  },
  {
    id: "BOB-3026",
    tigerId: "T-02",
    tigerName: "Chhindimatta Male",
    station: "ST-12",
    timestamp: "15 Aug 2026 · 04:55 IST",
    gps: "21.7331° N, 79.3320° E",
    image: trap1,
    detectionConfidence: 95,
    imageQuality: "Good",
    bodyVisibility: 90,
    faceVisibility: 62,
    posture: {
      label: "Walking",
      confidence: 87,
      observed: [
        "Steady diagonal gait, even stride length",
        "Head level, shoulders relaxed",
        "Tail low with a slight curve",
      ],
      sufficient: true,
    },
    facialCues: {
      observed: ["Head oriented along direction of travel", "Ears neutral"],
      interpretation: "Appears relaxed",
      confidence: 66,
      sufficient: true,
    },
    anomaly: null,
    behaviour: {
      state: "routine",
      label: "Normal / Routine Activity",
      confidence: 85,
      reason: "Even stride and relaxed carriage consistent with routine patrol movement.",
    },
    evidence: [
      "Tiger detected (95% detection confidence)",
      "Body clearly visible — 90% of silhouette in frame",
      "Even stride length measured across 3 frames",
      "No anomaly signals detected",
    ],
    context: "Core-zone forest road, pre-dawn capture.",
    temporal: {
      previous: "Routine patrol movement along the core road",
      current: "Walking",
      change: "No significant change",
      confidence: 83,
      observationsCompared: 14,
    },
    comparison: null,
    review: { decision: "Confirmed", officer: "R. Deshmukh (Range Officer)", at: "15 Aug 2026 · 11:40" },
    alert: null,
  },
  {
    id: "BOB-3022",
    tigerId: "T-08",
    tigerName: "Tuiya Female",
    station: "ST-31",
    timestamp: "14 Aug 2026 · 19:26 IST",
    gps: "21.7102° N, 79.1985° E",
    image: trap3,
    detectionConfidence: 89,
    imageQuality: "Moderate",
    bodyVisibility: 72,
    faceVisibility: 48,
    posture: {
      label: "Standing",
      confidence: 70,
      observed: [
        "Body squared, head lowered toward ground",
        "Visible external material around the left forelimb",
      ],
      sufficient: true,
    },
    facialCues: {
      observed: ["Head lowered, face angled away"],
      interpretation: "Insufficient evidence for a facial-cue estimate",
      confidence: 38,
      sufficient: false,
    },
    anomaly: {
      observation:
        "Possible external obstruction or entanglement around the left forelimb. Not a diagnosis.",
      confidence: 64,
      action: "Request field verification before any intervention is planned.",
    },
    behaviour: {
      state: "deviation",
      label: "Possible Distress / Unusual State",
      confidence: 69,
      reason:
        "A visible external obstruction combined with a repeated lowered-head posture across 2 observations supports flagging for verification.",
    },
    evidence: [
      "Tiger detected (89% detection confidence)",
      "Body visible — 72% of silhouette in frame",
      "External material detected adjacent to the left forelimb",
      "Similar observation found in 1 previous image",
      "Face not sufficiently visible — facial cues excluded from the estimate",
    ],
    context: "Buffer-zone thicket edge, dusk capture, dense vegetation partly across the frame.",
    temporal: {
      previous: "Routine walking and marking behaviour",
      current: "Repeated lowered-head posture with visible external material",
      change: "Potential visible anomaly",
      confidence: 69,
      observationsCompared: 2,
    },
    comparison: {
      previousImage: trap2,
      previousLabel: "Routine movement",
      previousDate: "07 Aug 2026 · 20:02 IST",
      changeLevel: "Moderate",
    },
    review: { decision: "Needs Field Verification", officer: "S. Meshram (Researcher)", at: "15 Aug 2026 · 08:15" },
    alert: {
      title: "Potential Visible Anomaly",
      severity: "critical",
      recommendation: "Dispatch verification patrol to the ST-31 beat.",
    },
  },
];

export const observationById = (id: string) =>
  behaviourObservations.find((o) => o.id === id);

export const observationsForTiger = (tigerId: string) =>
  behaviourObservations.filter((o) => o.tigerId === tigerId);

export const behaviourSummary = () => {
  const all = behaviourObservations;
  return {
    routine: all.filter((o) => o.behaviour.state === "routine").length,
    attentive: all.filter((o) => o.behaviour.state === "attentive").length,
    deviation: all.filter((o) => o.behaviour.state === "deviation").length,
    anomalies: all.filter((o) => o.anomaly !== null).length,
    needsReview: all.filter(
      (o) => o.review.decision === "Pending" || o.review.decision === "Needs Field Verification",
    ).length,
    insufficient: all.filter((o) => o.behaviour.state === "insufficient").length,
  };
};

/** Section 11 — condensed behaviour timeline used inside tiger profiles. */
export type BehaviourTimelineEntry = {
  date: string;
  label: string;
  state: BehaviourState;
  confidence: number;
  anomaly: boolean;
};

export const behaviourTimeline: Record<string, BehaviourTimelineEntry[]> = {
  "T-17": [
    { date: "18 Aug 2026", label: "Alert / attentive · possible unusual posture", state: "deviation", confidence: 78, anomaly: true },
    { date: "16 Aug 2026", label: "Walking", state: "routine", confidence: 82, anomaly: false },
    { date: "14 Aug 2026", label: "Resting", state: "routine", confidence: 88, anomaly: false },
    { date: "12 Aug 2026", label: "Possible unusual posture", state: "deviation", confidence: 66, anomaly: true },
    { date: "09 Aug 2026", label: "Routine movement", state: "routine", confidence: 85, anomaly: false },
  ],
  "T-08": [
    { date: "17 Aug 2026", label: "Walking", state: "routine", confidence: 79, anomaly: false },
    { date: "14 Aug 2026", label: "Possible external obstruction", state: "deviation", confidence: 69, anomaly: true },
    { date: "11 Aug 2026", label: "Standing", state: "routine", confidence: 74, anomaly: false },
    { date: "07 Aug 2026", label: "Routine movement", state: "routine", confidence: 81, anomaly: false },
  ],
  "T-01": [
    { date: "17 Aug 2026", label: "Resting", state: "routine", confidence: 86, anomaly: false },
    { date: "13 Aug 2026", label: "Walking", state: "routine", confidence: 84, anomaly: false },
    { date: "08 Aug 2026", label: "Attentive / alert", state: "attentive", confidence: 73, anomaly: false },
  ],
  "T-21": [
    { date: "16 Aug 2026", label: "Attentive / alert", state: "attentive", confidence: 77, anomaly: false },
    { date: "12 Aug 2026", label: "Walking", state: "routine", confidence: 83, anomaly: false },
  ],
  "T-02": [
    { date: "15 Aug 2026", label: "Walking", state: "routine", confidence: 85, anomaly: false },
    { date: "10 Aug 2026", label: "Resting", state: "routine", confidence: 87, anomaly: false },
  ],
  "T-12": [
    { date: "15 Aug 2026", label: "Insufficient evidence", state: "insufficient", confidence: 0, anomaly: false },
    { date: "21 Jul 2026", label: "Walking", state: "routine", confidence: 80, anomaly: false },
  ],
};
