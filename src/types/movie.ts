export interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
}

export interface OmdbSearchResponse {
  Response: 'True' | 'False';
  Search?: Movie[];
  Error?: string;
}
