import { DAFTAR_GENRE, STATUS_ANIME } from './anime-constants.js';

export interface AnimeAiResult {
  judul: string;
  genre: string[];
  rating: number | null;
  episode: number | null;
  status: string;
  popularitas: number;
  gambar: string;
  sinopsis: string;
}

export function normalizeAnime(data: any): AnimeAiResult {
  const sumber =
    data && typeof data === 'object' && !Array.isArray(data)
      ? data
      : {};

  const judul =
    typeof sumber.judul === 'string' &&
    sumber.judul.trim().length >= 2
      ? sumber.judul.trim().slice(0, 150)
      : 'Judul Anime Belum Diketahui';

  const genreMentah = Array.isArray(sumber.genre)
    ? sumber.genre
    : [];

  const genre: string[] = Array.from(
    new Set<string>(
        genreMentah
        .filter((item: unknown): item is string =>
            typeof item === 'string'
        )
        .map((item: string) => item.trim())
        .filter((item: string) =>
            DAFTAR_GENRE.includes(item)
        ),
    ),
);

  const rating =
    typeof sumber.rating === 'number' &&
    Number.isFinite(sumber.rating) &&
    sumber.rating >= 0 &&
    sumber.rating <= 10
      ? sumber.rating
      : null;

  const episode =
    Number.isInteger(sumber.episode) &&
    sumber.episode >= 0
      ? sumber.episode
      : null;

  const status = Object.prototype.hasOwnProperty.call(
    STATUS_ANIME,
    sumber.status,
  )
    ? sumber.status
    : 'ongoing';

  const popularitas =
    typeof sumber.popularitas === 'number' &&
    Number.isFinite(sumber.popularitas)
      ? Math.min(100, Math.max(0, Math.round(sumber.popularitas)))
      : 0;

  const sinopsis =
    typeof sumber.sinopsis === 'string'
      ? sumber.sinopsis.trim().slice(0, 3000)
      : '';

  return {
    judul,
    genre,
    rating,
    episode,
    status,
    popularitas,
    gambar: '',
    sinopsis,
  };
}
