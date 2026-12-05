export type Verdict = "RED" | "AMBER" | "GREEN";

export interface Tactic {
  name: string;
  explanation: string;
}

export interface AnalyzeResult {
  verdict: Verdict;
  confidence: number;
  headline: string;
  tactics: Tactic[];
  reasons: string[];
  do_now: string[];
  say_this: string;
}

export interface PreparedImage {
  previewUrl: string;
  imageBase64: string;
  mimeType: "image/jpeg";
}
