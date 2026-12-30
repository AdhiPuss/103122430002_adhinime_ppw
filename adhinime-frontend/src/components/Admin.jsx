import { useMemo, useState } from 'react';
import FormAnime from './FormAnime';
import TabelAnime from './TabelAnime';
import { STATUS_ANIME } from '../data/animeAwal';
// import '../../public/css/admin.css';

function Admin({
  daftarAnime = [],
  onTambah,
  onUbah,
  onHapus,
}) {
  const [tampilanForm, setTampilanForm] = useState(false);
  const [animeDiedit, setAnimeDiedit] = useState(null);
  const [animeDihapus, setAnimeDihapus] = useState(null);
  const [kataKunci, setKataKunci] = useState('');
  const [filterStatus, setFilterStatus] = useState('semua');

  const statistik = useMemo(() => ({
    total: daftarAnime.length,
    ongoing: daftarAnime.filter(
      (a) => a.status === 'ongoing'
    ).length,
    completed: daftarAnime.filter(
      (a) => a.status === 'completed'
    ).length,
    upcoming: daftarAnime.filter(
      (a) => a.status === 'upcoming'
    ).length,
  }), [daftarAnime]);

  const daftarTerfilter = useMemo(() => {
    return daftarAnime.filter((anime) => {
      const cocokJudul = anime.judul
        .toLowerCase()
        .includes(kataKunci.toLowerCase());

      const cocokStatus =
        filterStatus === 'semua' ||
        anime.status === filterStatus;

      return cocokJudul && cocokStatus;
    });
  }, [daftarAnime, kataKunci, filterStatus]);

  const bukaTambah = () => {
    setAnimeDiedit(null);
    setTampilanForm(true);
  };

  const bukaEdit = (anime) => {
    setAnimeDiedit(anime);
    setTampilanForm(true);
  };

  const tutupForm = () => {
    setTampilanForm(false);
    setAnimeDiedit(null);
  };

  const simpanAnime = async (data) => {
    try {
      if (animeDiedit) {
        await onUbah(animeDiedit.id, data);
      } else {
        await onTambah(data);
      }

      tutupForm();
    } catch (error) {
      console.error(error);
      alert(error.message || 'Gagal menyimpan Anime.');
    }
  };

  const konfirmasiHapus = async () => {
    if (!animeDihapus) return;

    try {
      await onHapus(animeDihapus.id);
      setAnimeDihapus(null);
    } catch (error) {
      alert(error.message || 'Gagal menghapus Anime.');
    }
  };

  return (
    <main className="admin-page">

      {/* HEADER */}
      <section className="admin-header">
        <div>
          <h1>AdhiNime Management</h1>

          <p>
            Kelola katalog Anime dan pantau data AdhiNime
            melalui satu tempat.
          </p>
        </div>

        <button
          className="admin-primary-btn"
          onClick={bukaTambah}
        >
          <span>＋</span> Tambah Anime
        </button>
      </section>

      {/* STATISTIK */}
      <section className="admin-stats">

        <div className="admin-stat">
          <div className="stat-top">
            <span>Total Anime</span>
            <span className="stat-icon">▣</span>
          </div>
          <strong>{statistik.total}</strong>
          <small>Seluruh katalog Anime</small>
        </div>

        <div className="admin-stat">
          <div className="stat-top">
            <span>Ongoing</span>
            <span className="stat-icon">◷</span>
          </div>
          <strong>{statistik.ongoing}</strong>
          <small>Anime sedang tayang</small>
        </div>

        <div className="admin-stat">
          <div className="stat-top">
            <span>Completed</span>
            <span className="stat-icon">✓</span>
          </div>
          <strong>{statistik.completed}</strong>
          <small>Anime telah selesai</small>
        </div>

        <div className="admin-stat">
          <div className="stat-top">
            <span>Upcoming</span>
            <span className="stat-icon">◉</span>
          </div>
          <strong>{statistik.upcoming}</strong>
          <small>Anime akan datang</small>
        </div>

      </section>

      {/* FORM */}
      {tampilanForm && (
        <section className="admin-form-wrapper">
          <div className="admin-form-heading">
            <div>
              <h2>
                {animeDiedit ? 'Edit Anime' : 'Tambah Anime Baru'}
              </h2>
            </div>

            <button
              className="admin-close-btn"
              onClick={tutupForm}
              aria-label="Tutup form"
            >
              ✕
            </button>
          </div>

          <FormAnime
            key={animeDiedit?.id || 'anime-baru'}
            dataAwal={animeDiedit}
            onSimpan={simpanAnime}
            onBatal={tutupForm}
          />
        </section>
      )}

      {/* TABEL */}
      <section className="admin-content">

        <div className="admin-content-heading">
          <div>
            <h2>Daftar Anime</h2>
            <p>
              Kelola informasi Anime yang tersedia di AdhiNime.
            </p>
          </div>

          <span className="admin-total-label">
            {daftarTerfilter.length} Anime ditemukan
          </span>
        </div>

        <div className="admin-toolbar">

          <div className="admin-search">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Cari judul Anime..."
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
            />
          </div>

          <select
            className="admin-filter"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="semua">Semua Status</option>

            {Object.entries(STATUS_ANIME).map(([kode, item]) => (
              <option key={kode} value={kode}>
                {item.label}
              </option>
            ))}
          </select>

        </div>

        <TabelAnime
          daftar={daftarTerfilter}
          onEdit={bukaEdit}
          onHapus={setAnimeDihapus}
        />

      </section>

      {/* KONFIRMASI HAPUS */}
      {animeDihapus && (
        <div className="admin-modal-overlay">
          <div className="admin-confirm-modal">

            <div className="admin-warning-icon">!</div>

            <h2>Hapus Anime?</h2>

            <p>
              Kamu yakin ingin menghapus
              <strong> {animeDihapus.judul} </strong>
              dari katalog AdhiNime?
            </p>

            <small>
              Data yang sudah dihapus tidak dapat dikembalikan.
            </small>

            <div className="admin-modal-actions">
              <button
                className="admin-cancel-btn"
                onClick={() => setAnimeDihapus(null)}
              >
                Batal
              </button>

              <button
                className="admin-delete-btn"
                onClick={konfirmasiHapus}
              >
                Ya, Hapus
              </button>
            </div>

          </div>
        </div>
      )}

    </main>
  );
}

export default Admin;
