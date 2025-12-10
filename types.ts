export enum Priority {
  High = "High",
  Medium = "Medium",
  Low = "Low"
}

export interface ActionItem {
  task: string;
  owner: string;
  priority: Priority;
  speaker: string;
}

export interface AnalysisResult {
  summaryPoints: string[];
  actionItems: ActionItem[];
}

export interface ProcessingState {
  status: 'idle' | 'loading' | 'success' | 'error';
  error?: string;
}