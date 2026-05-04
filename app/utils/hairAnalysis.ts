export interface Answers {
  name?: string;
  phone?: string;
  age?: string;
  gender?: string;
  concern?: string;
  stage?: string;
  lifestyle?: string;
}

export interface DiagnosisResult {
  severity: "mild" | "moderate" | "severe";
  title: string;
  summary: string;
  causes: string[];
  treatmentPlan: TreatmentStep[];
  detectedArea: string;
  recoveryTime: string;
  successRate: number;
}

interface TreatmentStep {
  phase: string;
  duration: string;
  items: string[];
  icon: string;
}

const STAGE_SEVERITY: Record<string, "mild" | "moderate" | "severe"> = {
  "st1": "mild",
  "st2": "mild",
  "st3": "moderate",
  "st4": "moderate",
  "st5": "severe",
};

const CONCERN_AREAS: Record<string, string> = {
  hairfall: "overall scalp",
  thinning: "crown and temples",
  receding: "frontal hairline",
  bald: "vertex and crown",
  dandruff: "entire scalp surface",
  growth: "follicular zones",
};

export function analyzeAnswers(answers: Answers): DiagnosisResult {
  const stage = answers.stage || "st3";
  const concern = answers.concern || "hairfall";
  const lifestyle = answers.lifestyle || "high-stress";

  const severity = STAGE_SEVERITY[stage] || "moderate";
  const detectedArea = CONCERN_AREAS[concern] || "crown area";

  const isMale = answers.gender === "male";
  const isHighStress = lifestyle === "high-stress" || lifestyle === "poor-sleep";
  const isPoorDiet = lifestyle === "poor-diet" || lifestyle === "sedentary";

  const causes: string[] = [];
  if (isHighStress) causes.push("Chronic stress elevating cortisol levels");
  if (isPoorDiet) causes.push("Nutritional deficiencies (Iron, Zinc, Biotin)");
  if (isMale && (stage === "st3" || stage === "st4" || stage === "st5"))
    causes.push("Androgenetic alopecia (DHT sensitivity)");
  causes.push("Weakened follicle root strength");
  if (concern === "dandruff") causes.push("Scalp microbiome imbalance");

  const treatmentPlan: TreatmentStep[] = [
    {
      phase: "Phase 1 – Root Activation",
      duration: "Month 1–2",
      icon: "🌱",
      items: [
        "Ayurvedic scalp oil (Bhringraj + Amla blend)",
        "Anti-DHT shampoo with Saw Palmetto",
        "Biotin + Collagen supplement",
      ],
    },
    {
      phase: "Phase 2 – Follicle Repair",
      duration: "Month 3–4",
      icon: "🔬",
      items: [
        "Minoxidil 5% topical (if recommended)",
        "Scalp micro-needling sessions (2/month)",
        "Protein-rich diet plan + Iron supplement",
      ],
    },
    {
      phase: "Phase 3 – Growth Acceleration",
      duration: "Month 5–6",
      icon: "🚀",
      items: [
        "PRP therapy evaluation",
        "Customised growth serum",
        "Monthly scalp health monitoring",
      ],
    },
  ];

  const titles: Record<string, string> = {
    mild: "Early Stage Hair Loss — Highly Recoverable",
    moderate: "Moderate Hair Loss — Targeted Treatment Needed",
    severe: "Advanced Hair Loss — Intensive Care Recommended",
  };

  const summaries: Record<string, string> = {
    mild: `Your analysis shows early-stage hair thinning in the ${detectedArea}. With the right treatment started now, 90%+ of users see significant regrowth within 3–4 months.`,
    moderate: `We detected active hair loss in the ${detectedArea}. This stage responds well to a structured treatment plan — most users see 60–70% regrowth within 5–6 months.`,
    severe: `Advanced hair loss detected across the ${detectedArea}. Our intensive 6-month protocol has helped thousands at this stage recover visible density.`,
  };

  const recovery: Record<string, string> = {
    mild: "3–4 months",
    moderate: "5–6 months",
    severe: "6–12 months",
  };

  const success: Record<string, number> = {
    mild: 94,
    moderate: 82,
    severe: 71,
  };

  return {
    severity,
    title: titles[severity],
    summary: summaries[severity],
    causes,
    treatmentPlan,
    detectedArea,
    recoveryTime: recovery[severity],
    successRate: success[severity],
  };
}
