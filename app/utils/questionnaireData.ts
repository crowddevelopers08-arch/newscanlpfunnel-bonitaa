export type QuestionType = "text" | "tel" | "number" | "single" | "stage" | "lifestyle";

export interface Option {
  id: string;
  label: string;
  artwork?: string;
  description?: string;
}

export interface Question {
  id: string;
  step: number;
  type: QuestionType;
  question: string;
  subtext?: string;
  placeholder?: string;
  options?: Option[];
  validation?: (value: string) => string | null;
}

export const QUESTIONS: Question[] = [
  {
    id: "name",
    step: 1,
    type: "text",
    question: "What's your name?",
    subtext: "Let's make this personal",
    placeholder: "Enter your full name",
    validation: (v) => (!v.trim() ? "Please enter your name" : null),
  },
  {
    id: "phone",
    step: 2,
    type: "tel",
    question: "Your phone number?",
    subtext: "We'll send your hair report here",
    placeholder: "10-digit mobile number",
    validation: (v) =>
      !/^[6-9]\d{9}$/.test(v.replace(/\s/g, ""))
        ? "Please enter a valid 10-digit mobile number"
        : null,
  },
  {
    id: "age",
    step: 3,
    type: "single",
    question: "What's your age group?",
    subtext: "Hair loss patterns differ by age",
    options: [
      { id: "18-25", label: "18–25", artwork: "youth", description: "Young Adult" },
      { id: "26-35", label: "26–35", artwork: "prime", description: "Adult" },
      { id: "36-45", label: "36–45", artwork: "midage", description: "Mid-Age" },
      { id: "46-55", label: "46–55", artwork: "mature", description: "Mature" },
      { id: "55+", label: "55+", artwork: "senior", description: "Senior" },
    ],
  },
  {
    id: "gender",
    step: 4,
    type: "single",
    question: "What's your gender?",
    subtext: "Helps us personalise your treatment",
    options: [
      { id: "male", label: "Male", artwork: "male" },
      { id: "female", label: "Female", artwork: "female" },
      { id: "other", label: "Other / Prefer not to say", artwork: "neutral" },
    ],
  },
  {
    id: "concern",
    step: 5,
    type: "single",
    question: "What's your primary hair concern?",
    subtext: "Select the one that bothers you most",
    options: [
      { id: "hairfall", label: "Excessive Hair Fall", artwork: "hairfall", description: "More than 100 strands/day" },
      { id: "thinning", label: "Hair Thinning", artwork: "thinning", description: "Hair feels weak & fine" },
      { id: "receding", label: "Receding Hairline", artwork: "hairline", description: "Hairline moving back" },
      { id: "bald", label: "Bald Patches", artwork: "baldpatch", description: "Visible bald spots" },
      { id: "dandruff", label: "Dandruff / Scalp Issues", artwork: "dandruff", description: "Itchy or flaky scalp" },
      { id: "growth", label: "Slow Hair Growth", artwork: "slowgrowth", description: "Hair not growing fast enough" },
    ],
  },
  {
    id: "stage",
    step: 6,
    type: "stage",
    question: "Which stage matches your hair loss?",
    subtext: "Select the image that best represents your current condition",
  },
  {
    id: "lifestyle",
    step: 7,
    type: "lifestyle",
    question: "What best describes your lifestyle?",
    subtext: "Stress, diet, and sleep directly impact hair health",
    options: [
      { id: "high-stress", label: "High Stress", artwork: "stress", description: "Deadlines, anxiety, pressure" },
      { id: "poor-diet", label: "Poor Diet", artwork: "diet", description: "Junk food, skipping meals" },
      { id: "poor-sleep", label: "Poor Sleep", artwork: "sleep", description: "Less than 6 hours/night" },
      { id: "sedentary", label: "Sedentary Lifestyle", artwork: "sedentary", description: "Little to no exercise" },
      { id: "healthy", label: "Fairly Healthy", artwork: "healthy", description: "Balanced diet & exercise" },
    ],
  },
];

export const HAIR_STAGES = [
  {
    id: "st1",
    label: "Stage I",
    description: "No visible hair loss",
    severity: "Normal",
    color: "#22c55e",
  },
  {
    id: "st2",
    label: "Stage II",
    description: "Slight temporal recession",
    severity: "Minimal",
    color: "#84cc16",
  },
  {
    id: "st3",
    label: "Stage III",
    description: "Moderate hairline recession",
    severity: "Early",
    color: "#eab308",
  },
  {
    id: "st4",
    label: "Stage IV",
    description: "Crown thinning & frontal loss",
    severity: "Moderate",
    color: "#f97316",
  },
  {
    id: "st5",
    label: "Stage V",
    description: "Extensive hair loss",
    severity: "Severe",
    color: "#dc2626",
  },
];
