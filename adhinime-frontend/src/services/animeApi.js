const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/anime`;

const getHeaders = (json = false) => {
  const token = sessionStorage.getItem('adhinime_access_token');

  return {
    ...(json && {
      'Content-Type': 'application/json',
    }),

    ...(token && {
      Authorization: `Bearer ${token}`,
    }),
  };
};

const bacaRespons = async (response) => {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || 'Permintaan Anime gagal.',
    );
  }

  return data;
};

export const ambilSemuaAnime = async () => {
  const response = await fetch(API_URL, {
    headers: getHeaders(),
  });

  return bacaRespons(response);
};

export const tambahAnimeApi = async (data) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify(data),
  });

  return bacaRespons(response);
};

export const ubahAnimeApi = async (id, data) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: getHeaders(true),
    body: JSON.stringify(data),
  });

  return bacaRespons(response);
};

export const hapusAnimeApi = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: getHeaders(),
  });

  return bacaRespons(response);
};
