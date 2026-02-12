
export interface GenerationState {
  isGenerating: boolean;
  code: string;
  error: string | null;
}

export interface LandingPageConfig {
  prompt: string;
}
