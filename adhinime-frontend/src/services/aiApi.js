const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const generateAnimeAi = async (deskripsi) => {
  const token = sessionStorage.getItem('adhinime_access_token');

  const response = await fetch(
    `${API_BASE_URL}/ai/generate-anime`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token && {
          Authorization: `Bearer ${token}`,
        }),
      },
      body: JSON.stringify({ deskripsi }),
    }
  );

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      typeof data.message === 'string'
        ? data.message
        : 'Gagal membuat data anime menggunakan AI.'
    );
  }

  return data.data;
};
