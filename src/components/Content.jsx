import './Content.css'

function Content() {
  return (
    <main>
      {/* ===== Section Home ===== */}
      <section id="home" className="section-home">
        <div className="home-hero">
          <span className="home-badge">✦ UTS Pemrograman Web 2</span>
          <h1>Selamat Datang di<br />Website Saya 👋</h1>
          <p>
            Nama saya <strong>Radithya Zulifa</strong>, mahasiswa jurusan TRPL semester 4.
          </p>
          <p>
            Website ini dibuat sebagai tugas UTS mata kuliah Pemrograman Web 2
            menggunakan <strong>React.js</strong>.
          </p>
          <div className="home-actions">
            <a href="#kontak" className="btn-primary">Hubungi Saya</a>
            <a href="#tentang" className="btn-outline">Tentang Saya</a>
          </div>
        </div>
      </section>

      {/* ===== Section Tentang ===== */}
      <section id="tentang" className="section-tentang">
        <div className="section-card">
          <h2 className="section-title">
            <span className="section-title-icon">👤</span>
            Tentang Saya
          </h2>
          <div className="section-divider"></div>

          <div className="info-grid">
            <div className="info-item">
              <p className="info-item-label">Nama Lengkap</p>
              <p className="info-item-value">Radithya Zulifa</p>
            </div>
            <div className="info-item">
              <p className="info-item-label">Jurusan</p>
              <p className="info-item-value">TRPL</p>
            </div>
            <div className="info-item">
              <p className="info-item-label">Semester</p>
              <p className="info-item-value">4 (Empat)</p>
            </div>
            <div className="info-item">
              <p className="info-item-label">Mata Kuliah</p>
              <p className="info-item-value">Pemrograman Web 2</p>
            </div>
          </div>

          <p className="tentang-desc">
            Saya seorang mahasiswa yang sedang belajar pengembangan web. Di semester ini 
            saya mempelajari berbagai konsep web seperti HTML, CSS, JavaScript, dan React.js. 
            Website ini merupakan implementasi dari pembelajaran yang telah saya dapatkan 
            selama perkuliahan.
          </p>
        </div>
      </section>
    </main>
  )
}

export default Content
