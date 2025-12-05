export interface FilterApiResponseInterface {
  genres: GenreInterface[];
  countries: Array<{ id: number; country: string }>;
}
export interface GenreInterface {
  id: number;
  genre: string;
}

export interface FilmsCollectionResponse {
  total: number;
  totalPages: number;
  items: Films[];
}
export interface Films {
  kinopoiskId: number;
  imdbId: string;
  nameRu?: string;
  nameEn?: string | null;
  nameOriginal: string;
  countries: Array<{ country: string }>;
  genres: Array<{ genre: string }>;
  ratingKinopoisk?: number | null;
  ratingImdb?: number | null;
  year: number;
  type: string;
  posterUrl?: string | null;
  posterUrlPreview?: string | null;
  coverUrl?: string | null;
  logoUrl?: string | null;
  description?: string;
  ratingAgeLimits?: string | null;
}
