const API_URL = 'http://localhost:3000/auth';
const TOKEN_KEY = 'adhinime_access_token';

export const getAccessToken = () => sessionStorage.getItem(TOKEN_KEY);

export const saveAccessToken = (token) => {
  sessionStorage.setItem(TOKEN_KEY, token);
};

export const clearAccessToken = () => {
  sessionStorage.removeItem(TOKEN_KEY);
};

const bacaRespons = async (response) => {
  const data = await response.json();

  if (!response.ok) {
    const message = Array.isArray(data.message)
      ? data.message.join(', ')
      : data.message;
    throw new Error(message || 'Permintaan autentikasi gagal.');
  }

  return data;
};

export const autentikasiApi = async (aksi, kredensial) => {
  const response = await fetch(`${API_URL}/${aksi}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(kredensial),
  });

  return bacaRespons(response);
};

export const ambilProfilApi = async () => {
  const response = await fetch(`${API_URL}/profile`, {
    headers: { Authorization: `Bearer ${getAccessToken()}` },
  });

  return bacaRespons(response);
};
