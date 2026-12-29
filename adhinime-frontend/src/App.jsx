import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Anime from './components/Anime';
import Trending from './components/Trending';
import Latest from './components/Latest';
import Genre from './components/Genre';
import Profil from './components/Profil';
import Admin from './components/Admin';
import AuthPage from './components/AuthPage';

import {
  ambilSemuaAnime,
  tambahAnimeApi,
  ubahAnimeApi,
  hapusAnimeApi,
} from './services/animeApi';

import {
  getAccessToken,
  saveAccessToken,
  clearAccessToken,
  ambilProfilApi,
} from './services/authApi';

function App() {
  const [user, setUser] = useState(null);
  const [daftarAnime, setDaftarAnime] = useState([]);
  const [halaman, setHalaman] = useState('home');
  const [fokusCari, setFokusCari] = useState(false);
  const [memeriksaAuth, setMemeriksaAuth] = useState(true);

  const role = user?.role || 'user';

  useEffect(() => {
    const periksaAuth = async () => {
      if (!getAccessToken()) {
        setMemeriksaAuth(false);
        return;
      }

      try {
        const hasil = await ambilProfilApi();
        setUser(hasil.user);
      } catch {
        clearAccessToken();
        setUser(null);
      } finally {
        setMemeriksaAuth(false);
      }
    };

    periksaAuth();
  }, []);

  useEffect(() => {
    if (!user) return;

    const muatAnime = async () => {
      try {
        const data = await ambilSemuaAnime();
        setDaftarAnime(data);
      } catch (error) {
        console.error('Gagal memuat Anime:', error);
      }
    };

    muatAnime();
  }, [user]);

  const handleAuthBerhasil = (hasil) => {
    saveAccessToken(hasil.accessToken);
    setUser(hasil.user);

    setHalaman(
      hasil.user.role === 'admin' ? 'admin' : 'home',
    );

    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    clearAccessToken();
    setUser(null);
    setDaftarAnime([]);
    setHalaman('home');
  };

  const pindah = (tujuan, cari = false) => {
    if (tujuan === 'admin' && role !== 'admin') {
      setHalaman('home');
      return;
    }

    setHalaman(tujuan);
    setFokusCari(cari);
    window.scrollTo(0, 0);
  };

  const tambahAnime = async (data) => {
    try {
      const hasil = await tambahAnimeApi(data);
      setDaftarAnime((prev) => [...prev, hasil]);
    } catch (error) {
      alert(error.message);
    }
  };

  const ubahAnime = async (id, data) => {
    try {
      const hasil = await ubahAnimeApi(id, data);

      setDaftarAnime((prev) =>
        prev.map((anime) =>
          anime.id === id ? hasil : anime,
        ),
      );
    } catch (error) {
      alert(error.message);
    }
  };

  const hapusAnime = async (id) => {
    try {
      await hapusAnimeApi(id);

      setDaftarAnime((prev) =>
        prev.filter((anime) => anime.id !== id),
      );
    } catch (error) {
      alert(error.message);
    }
  };

  if (memeriksaAuth) {
    return (
      <main className="auth-loading">
        Memeriksa autentikasi AdhiNime...
      </main>
    );
  }

  if (!user) {
    return <AuthPage onBerhasil={handleAuthBerhasil} />;
  }

  return (
    <>
      <Header
        halaman={halaman}
        role={role}
        user={user}
        onPindah={pindah}
        onLogout={handleLogout}
      />

      {halaman === 'home' && (
        <Home daftarAnime={daftarAnime} onPindah={pindah} />
      )}

      {halaman === 'anime' && (
        <Anime daftarAnime={daftarAnime} fokusCari={fokusCari} />
      )}

      {halaman === 'trending' && (
        <Trending daftarAnime={daftarAnime} onPindah={pindah} />
      )}

      {halaman === 'latest' && (
        <Latest daftarAnime={daftarAnime} onPindah={pindah} />
      )}

      {halaman === 'genre' && (
        <Genre daftarAnime={daftarAnime} />
      )}

      {halaman === 'profil' && (
        <Profil role={role} user={user} />
      )}

      {halaman === 'admin' && role === 'admin' && (
        <Admin
          daftarAnime={daftarAnime}
          onTambah={tambahAnime}
          onUbah={ubahAnime}
          onHapus={hapusAnime}
        />
      )}

      <Footer />
    </>
  );
}

export default App;
