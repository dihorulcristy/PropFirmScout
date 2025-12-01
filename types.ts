export interface SearchResult {
  text: string;
  groundingSources: GroundingSource[];
}

export interface GroundingSource {
  title: string;
  url: string;
}

export interface ThinkingResult {
  text: string;
}

export enum Tab {
  OVERVIEW = 'overview',
  ANALYSIS = 'analysis',
}

export interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
}