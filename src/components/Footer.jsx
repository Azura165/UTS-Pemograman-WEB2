import './Footer.css'

function Footer() {
  const tahun = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-brand">Radithya Zulifa</p>
        <div className="footer-divider"></div>
        <p className="footer-text">
          Mahasiswa Teknologi Rekayasa Perangkat Lunak (TRPL) Semester 4
        </p>
        <p className="footer-text">
          Tugas UTS Mata Kuliah Pemrograman Web 2
        </p>
        <p className="footer-copy">
          &copy; {tahun} Radithya Zulifa. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
