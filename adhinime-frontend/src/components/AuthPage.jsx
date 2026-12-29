import { useState } from 'react';
import { autentikasiApi } from '../services/authApi';

function AuthPage({ onBerhasil }) {
  const [aksi, setAksi] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [memproses, setMemproses] = useState(false);

  const kirim = async (event) => {
    event.preventDefault();
    setError('');
    setMemproses(true);

    try {
      const hasil = await autentikasiApi(aksi, { email, password });
      onBerhasil(hasil);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setMemproses(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <h1>{aksi === 'login' ? 'Masuk ke AdhiNime' : 'Buat Akun'}</h1>
        <p>
          {aksi === 'login'
            ? 'Masuk untuk mengelola katalog anime.'
            : 'Daftar untuk mulai mengelola katalog anime.'}
        </p>

        <form onSubmit={kirim}>
          <label htmlFor="auth-email">Email</label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />

          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            autoComplete={aksi === 'login' ? 'current-password' : 'new-password'}
            minLength={8}
            maxLength={72}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <small>Password minimal 8 karakter.</small>

          {error && <p className="auth-error" role="alert">{error}</p>}

          <button className="btn-primary auth-submit" disabled={memproses}>
            {memproses ? 'Memproses...' : aksi === 'login' ? 'Masuk' : 'Daftar'}
          </button>
        </form>

        <button
          className="auth-switch"
          type="button"
          onClick={() => {
            setAksi(aksi === 'login' ? 'register' : 'login');
            setError('');
          }}
        >
          {aksi === 'login'
            ? 'Belum punya akun? Daftar'
            : 'Sudah punya akun? Masuk'}
        </button>
      </section>
    </main>
  );
}

export default AuthPage;
