export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "support" | "onboarding" | "billing" | "technical";
}
