export interface Album {
  collectionId: number;
  collectionName: string;
  artistName: string;
  artworkUrl100: string;
  artworkUrl60: string;
  collectionPrice: number;
  currency: string;
  releaseDate: string;
  primaryGenreName: string;
  trackCount: number;
  copyright: string;
  description?: string;
  previewUrl: string;
}

export interface SearchResponse {
  resultCount: number;
  results: Album[];
}
