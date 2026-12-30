import {
  STATUS_ANIME,
  poster,
  teksRating,
} from '../data/animeAwal';

function TabelAnime({ daftar, onEdit, onHapus }) {
  if (daftar.length === 0) {
    return (
      <div className="admin-empty">
        <div className="admin-empty-icon">▤</div>
        <h3>Anime tidak ditemukan</h3>
        <p>
          Belum ada Anime yang sesuai dengan pencarian atau filter.
        </p>
      </div>
    );
  }

  return (
    <section className="tabel-box">
      <table className="tabel-anime">
        <thead>
          <tr>
            <th>Poster</th>
            <th>Judul Anime</th>
            <th>Genre</th>
            <th>Rating</th>
            <th>Episode</th>
            <th>Popularitas</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {daftar.map((anime) => (
            <tr key={anime.id}>
              <td>
                <img
                  className="thumb"
                  src={poster(anime)}
                  alt={anime.judul}
                  loading="lazy"
                />
              </td>

              <td className="judul-sel">
                {anime.judul}
              </td>

              <td>
                <div className="admin-genre-list">
                  {(anime.genre || []).map((g) => (
                    <span key={g}>{g}</span>
                  ))}
                </div>
              </td>

              <td>
                ⭐ {teksRating(anime)}
              </td>

              <td>
                {anime.episode ?? '-'}
              </td>

              <td>
                <div className="popularitas-cell">
                  <div className="popularitas-track">
                    <div
                      className="popularitas-fill"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(0, anime.popularitas || 0)
                        )}%`,
                      }}
                    />
                  </div>

                  <span>{anime.popularitas ?? 0}</span>
                </div>
              </td>

              <td>
                <span
                  className={`status-badge status-${anime.status}`}
                >
                  {STATUS_ANIME[anime.status]?.label || anime.status}
                </span>
              </td>

              <td>
                <div className="aksi">
                  <button
                    className="btn-edit-kecil"
                    onClick={() => onEdit(anime)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-hapus-kecil"
                    onClick={() => onHapus(anime)}
                  >
                    Hapus
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default TabelAnime;
