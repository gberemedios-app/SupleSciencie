export interface SearchSource {
  title: string;
  uri: string;
}

export interface GroundingChunk {
  web?: {
    uri?: string;
    title?: string;
  };
}

export interface GroundingMetadata {
  groundingChunks?: GroundingChunk[];
}

export interface SearchResponse {
  text: string;
  sources: SearchSource[];
}

export enum SearchMode {
  SUPPLEMENT = 'SUPPLEMENT',
  PATHOLOGY = 'PATHOLOGY',
}