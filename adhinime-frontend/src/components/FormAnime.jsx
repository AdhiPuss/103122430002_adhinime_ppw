import { useState } from 'react';
import { DAFTAR_GENRE, STATUS_ANIME } from '../data/animeAwal';
import { generateAnimeAi } from '../services/aiApi';

function FormAnime({ dataAwal, onSimpan, onBatal }) {
  const [judul, setJudul] = useState(dataAwal?.judul || '');
  const [genre, setGenre] = useState(dataAwal?.genre || []);
  const [rating, setRating] = useState(
    dataAwal?.rating != null ? String(dataAwal.rating) : ''
  );
  const [episode, setEpisode] = useState(
    dataAwal?.episode != null ? String(dataAwal.episode) : ''
  );
  const [status, setStatus] = useState(dataAwal?.status || 'ongoing');
  const [popularitas, setPopularitas] = useState(
    String(dataAwal?.popularitas ?? 50)
  );
  const [gambar, setGambar] = useState(dataAwal?.gambar || '');
  const [sinopsis, setSinopsis] = useState(dataAwal?.sinopsis || '');
  const [pesanError, setPesanError] = useState('');
  const [loading, setLoading] = useState(false);
  const [deskripsiAi, setDeskripsiAi] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [pesanAi, setPesanAi] = useState('');

  const pilihGenre = (nama) => {
    setGenre((prev) =>
      prev.includes(nama)
        ? prev.filter((g) => g !== nama)
        : [...prev, nama]
    );
  };

  const handleGenerateAi = async () => {
    setPesanAi('');

    if (deskripsiAi.trim().length < 10) {
      setPesanAi('Deskripsi minimal 10 karakter.');
      return;
    }

    try {
      setLoadingAi(true);

      const hasil = await generateAnimeAi(deskripsiAi);

      // AI hanya mengisi draf form.
      // Tidak ada penyimpanan database di sini.
      setJudul(hasil.judul || '');
      setGenre(Array.isArray(hasil.genre) ? hasil.genre : []);
      setRating(
        hasil.rating == null ? '' : String(hasil.rating)
      );
      setEpisode(
        hasil.episode == null ? '' : String(hasil.episode)
      );
      setStatus(hasil.status || 'ongoing');
      setPopularitas(String(hasil.popularitas ?? 0));
      setGambar('');
      setSinopsis(hasil.sinopsis || '');

      setPesanAi(
        'Data berhasil dibuat! Silakan periksa dan edit sebelum disimpan.'
      );
    } catch (error) {
      setPesanAi(
        error.message || 'Gagal menghubungi layanan AI.'
      );
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPesanError('');

    if (!judul.trim()) {
      setPesanError('Judul Anime wajib diisi.');
      return;
    }

    if (genre.length === 0) {
      setPesanError('Pilih minimal satu genre.');
      return;
    }

    if (rating !== '' && (Number(rating) < 0 || Number(rating) > 10)) {
      setPesanError('Rating harus berada di antara 0 sampai 10.');
      return;
    }

    if (episode !== '' && Number(episode) < 0) {
      setPesanError('Episode tidak boleh negatif.');
      return;
    }

    if (Number(popularitas) < 0 || Number(popularitas) > 100) {
      setPesanError('Popularitas harus berada di antara 0 sampai 100.');
      return;
    }

    const data = {
      judul: judul.trim(),
      gambar: gambar.trim(),
      genre,
      rating: rating === '' ? null : Number(rating),
      episode: episode === '' ? null : Number(episode),
      status,
      popularitas: Number(popularitas),
      sinopsis: sinopsis.trim(),
    };

    try {
      setLoading(true);
      await onSimpan(data);
    } catch (error) {
      setPesanError(error.message || 'Gagal menyimpan Anime.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admin-form-box">
      <form className="admin-form" onSubmit={handleSubmit}>
        <div className="ai-assistant-box">
          <div className="ai-assistant-heading">
            <div>
              <h3>✨ AI Anime Assistant</h3>
              <p>
                Buat data anime secara otomatis dari deskripsi
                menggunakan bantuan AI.
              </p>
            </div>
          </div>

          <label>
            Deskripsi Anime
            <textarea
              placeholder="Contoh: Buat data anime Frieren, anime fantasy adventure tentang penyihir elf..."
              value={deskripsiAi}
              onChange={(e) => setDeskripsiAi(e.target.value)}
              rows="4"
              maxLength="2000"
              disabled={loadingAi}
            />
          </label>

          <div className="ai-assistant-action">
            <small>
              {deskripsiAi.length}/2000 karakter
            </small>

            <button
              type="button"
              className="btn-generate-ai"
              onClick={handleGenerateAi}
              disabled={loadingAi || loading}
            >
              {loadingAi
                ? '✨ Sedang membuat data...'
                : '✨ Generate dengan AI'}
            </button>
          </div>

          {pesanAi && (
            <p
              className={
                pesanAi.startsWith('Data berhasil')
                  ? 'pesan-ai-sukses'
                  : 'pesan-error'
              }
              role="status"
            >
              {pesanAi}
            </p>
          )}
        </div>
        <div className="admin-row">
          <label>
            Judul Anime *
            <input
              type="text"
              placeholder="Contoh: Dandadan Season 2"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              required
            />
          </label>

          <label>
            Rating (0–10)
            <input
              type="number"
              min="0"
              max="10"
              step="0.1"
              placeholder="8.5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            />
          </label>

          <label>
            Episode
            <input
              type="number"
              min="0"
              placeholder="12"
              value={episode}
              onChange={(e) => setEpisode(e.target.value)}
            />
          </label>

          <label>
            Status
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {Object.entries(STATUS_ANIME).map(([kode, item]) => (
                <option key={kode} value={kode}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            Popularitas (0–100)
            <input
              type="number"
              min="0"
              max="100"
              value={popularitas}
              onChange={(e) => setPopularitas(e.target.value)}
            />
          </label>
        </div>

        <label>
          Poster Anime
          <input
            type="text"
            placeholder="/asset/img/nama-file.jpg atau URL gambar"
            value={gambar}
            onChange={(e) => setGambar(e.target.value)}
          />
        </label>

        {gambar && (
          <div className="admin-poster-preview">
            <span>Preview Poster</span>
            <img
              src={gambar}
              alt="Preview poster Anime"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        )}

        <label>
          Sinopsis
          <textarea
            placeholder="Ceritakan singkat tentang Anime ini..."
            value={sinopsis}
            onChange={(e) => setSinopsis(e.target.value)}
            rows="5"
          />
        </label>

        <div className="genre-pilihan">
          <span>Genre *:</span>

          {DAFTAR_GENRE.map((nama) => (
            <button
              key={nama}
              type="button"
              className={
                genre.includes(nama)
                  ? 'chip chip-aktif'
                  : 'chip'
              }
              onClick={() => pilihGenre(nama)}
            >
              {nama}
            </button>
          ))}
        </div>

        {pesanError && (
          <p className="pesan-error">{pesanError}</p>
        )}

        <div className="form-tombol">
          <button
            type="submit"
            className="btn-tambah"
            disabled={loading}
          >
            {loading
              ? 'Menyimpan...'
              : dataAwal
                ? 'Simpan Perubahan'
                : 'Tambah Anime'}
          </button>

          <button
            type="button"
            className="btn-batal"
            onClick={onBatal}
            disabled={loading}
          >
            Batal
          </button>
        </div>

      </form>
    </section>
  );
}

export default FormAnime;
