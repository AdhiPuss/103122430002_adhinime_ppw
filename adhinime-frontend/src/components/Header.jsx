import { useState } from 'react';

function Header({
  halaman,
  role,
  user,
  onPindah,
  onLogout,
}) {
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  const menu = [
    ['home', 'Home'],
    ['anime', 'Anime'],
    ['trending', 'Trending'],
    ['latest', 'Latest'],
    ['genre', 'Genre'],
  ];

  if (role === 'admin') {
    menu.push(['admin', 'Admin']);
  }

  const klik = (e, tujuan, cari = false) => {
    e.preventDefault();
    onPindah(tujuan, cari);
    setMenuTerbuka(false);
  };

  return (
    <header className="navbar">
      <div
        className="logo"
        onClick={() => onPindah('home')}
        style={{ cursor: 'pointer' }}
      >
        AdhiNime
      </div>

      <nav id="menu" className={menuTerbuka ? 'open' : ''}>
        {menu.map(([kode, label]) => (
          <a
            key={kode}
            href="#"
            className={halaman === kode ? 'active' : ''}
            onClick={(e) => klik(e, kode)}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <span className="nav-user-email" title={user?.email}>
          {user?.email}
        </span>

        {role === 'admin' && (
          <span className="nav-admin-badge">
            ADMIN
          </span>
        )}

        <a
          href="#"
          title="Cari anime"
          onClick={(e) => klik(e, 'anime', true)}
        >
          🔍
        </a>

        <a
          href="#"
          title="Profil"
          onClick={(e) => klik(e, 'profil')}
        >
          👤
        </a>

        <button
          className="btn-logout"
          onClick={onLogout}
        >
          Logout
        </button>

        <button
          id="menu-btn"
          onClick={() => setMenuTerbuka(!menuTerbuka)}
        >
          ☰
        </button>
      </div>
    </header>
  );
}

export default Header;
