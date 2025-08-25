
export interface Source {
  uri: string;
  title: string;
}

export interface GroundingChunk {
  web?: { // Optional because the API might return other types of chunks or none
    uri: string;
    title: string;
  };
  // We can add retrievedContext if needed, but sticking to `web` as per problem description focus
}

export interface AdviceResult {
  text: string;
  sources: Source[];
}

export enum AdviceType {
  Sustainability = 'Sustainability',
  Financial = 'Financial',
}
    