import { useState } from 'react';
import { autentikasiApi } from '../services/authApi';
import './AuthPage.css';

function AuthPage({ onBerhasil }) {
  const [aksi, setAksi] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [lihatPassword, setLihatPassword] = useState(false);
  const [error, setError] = useState('');
  const [memproses, setMemproses] = useState(false);

  const kirim = async (event) => {
    event.preventDefault();
    setError('');
    setMemproses(true);

    try {
      const hasil = await autentikasiApi(aksi, {
        email: email.trim(),
        password,
      });

      onBerhasil(hasil);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setMemproses(false);
    }
  };

  const gantiAksi = () => {
    setAksi(aksi === 'login' ? 'register' : 'login');
    setError('');
    setPassword('');
    setLihatPassword(false);
  };

  return (
    <main className="auth-page">
      <div className="auth-background"></div>

      <section className="auth-card">
        <a href="/" className="auth-logo">
          Adhi<span>Nime</span>
        </a>

        <div className="auth-heading">
          <span className="auth-label">
            {aksi === 'login' ? 'HELLO 🤗' : 'JOIN OUR COMMUNITY'}
          </span>

          <h1>
            {aksi === 'login'
              ? 'Welcome Back!'
              : 'Create Your Account'}
          </h1>

          <p>
            {aksi === 'login'
              ? 'Masuk ke akunmu dan lanjutkan explore anime'
              : 'Buat akun AdhiNime dan mulai petualanganmu'}
          </p>
        </div>

        <form onSubmit={kirim} className="auth-form">
          <div className="auth-field">
            <label htmlFor="auth-email">Email Address</label>

            <input
              id="auth-email"
              type="email"
              placeholder="nama@email.com"
              autoComplete="email"
              maxLength={254}
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>

            <div className="auth-password-wrapper">
              <input
                id="auth-password"
                type={lihatPassword ? 'text' : 'password'}
                placeholder="Minimal 8 karakter"
                autoComplete={
                  aksi === 'login'
                    ? 'current-password'
                    : 'new-password'
                }
                minLength={8}
                maxLength={72}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />

              <button
                type="button"
                className="auth-show-password"
                onClick={() => setLihatPassword(!lihatPassword)}
              >
                {lihatPassword ? 'Hide' : 'Show'}
              </button>
            </div>

            <small>Password minimal 8 karakter.</small>
          </div>

          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={memproses}
          >
            {memproses
              ? 'Please wait...'
              : aksi === 'login'
                ? 'Sign In'
                : 'Create Account'}
          </button>
        </form>

        <div className="auth-divider">
          <span>OR</span>
        </div>

        <p className="auth-switch">
          {aksi === 'login'
            ? "Don't have an account?"
            : 'Already have an account?'}

          <button type="button" onClick={gantiAksi}>
            {aksi === 'login' ? 'Sign Up' : 'Sign In'}
          </button>
        </p>

        <p className="auth-footer">
          Your Anime, Your World.
        </p>
      </section>
    </main>
  );
}

export default AuthPage;
