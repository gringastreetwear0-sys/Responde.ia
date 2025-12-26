export enum ResponseTone {
  SHORT = 'SHORT',
  NORMAL = 'NORMAL',
  DETAILED = 'DETAILED'
}

export interface GenerationRequest {
  customerComplaint: string;
  internalNotes: string;
  storePolicies: string;
  tone: ResponseTone;
}

export interface GenerationResult {
  response: string;
  error?: string;
}