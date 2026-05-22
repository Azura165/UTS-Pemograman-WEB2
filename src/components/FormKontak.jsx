import { useState } from 'react'
import './FormKontak.css'

// State awal form yang kosong
const initialForm = {
  nama: '',
  email: '',
  judul: '',
  pesan: '',
}

function FormKontak() {
  const [form, setForm]         = useState(initialForm)
  const [errors, setErrors]     = useState({})
  const [sukses, setSukses]     = useState(false)
  const [loading, setLoading]   = useState(false)

  // Handle perubahan input
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    // Hapus error saat user mulai mengetik
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  // Validasi form
  const validate = () => {
    const newErrors = {}
    if (!form.nama.trim())   newErrors.nama  = 'Nama lengkap harus diisi.'
    if (!form.email.trim())  newErrors.email = 'Email harus diisi.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                             newErrors.email = 'Format email tidak valid.'
    if (!form.judul.trim())  newErrors.judul = 'Judul pesan harus diisi.'
    if (!form.pesan.trim())  newErrors.pesan = 'Pesan harus diisi.'
    return newErrors
  }

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Simulasi pengiriman pesan
    setLoading(true)
    setTimeout(() => {
      setForm(initialForm)
      setErrors({})
      setSukses(true)
      setLoading(false)
      // Sembunyikan notifikasi sukses setelah 4 detik
      setTimeout(() => setSukses(false), 4000)
    }, 800)
  }

  return (
    <section id="kontak" className="section-kontak">
      <div className="kontak-card">
        {/* Judul section */}
        <h2 className="section-title">
          <span className="section-title-icon">✉️</span>
          Form Kontak
        </h2>
        <div className="section-divider"></div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Silakan isi form di bawah ini jika ingin menghubungi saya.
        </p>

        {/* Form */}
        <form id="formKontak" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">

            {/* Nama Lengkap */}
            <div className="form-group">
              <label htmlFor="nama">
                Nama Lengkap <span>*</span>
              </label>
              <input
                type="text"
                id="nama"
                name="nama"
                value={form.nama}
                onChange={handleChange}
                placeholder="Masukkan nama lengkap"
                className={errors.nama ? 'error' : ''}
                autoComplete="name"
              />
              {errors.nama && <span className="field-error">{errors.nama}</span>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label htmlFor="email">
                Email <span>*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="contoh@email.com"
                className={errors.email ? 'error' : ''}
                autoComplete="email"
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            {/* Judul Pesan */}
            <div className="form-group full-width">
              <label htmlFor="judul">
                Judul Pesan <span>*</span>
              </label>
              <input
                type="text"
                id="judul"
                name="judul"
                value={form.judul}
                onChange={handleChange}
                placeholder="Masukkan judul pesan"
                className={errors.judul ? 'error' : ''}
              />
              {errors.judul && <span className="field-error">{errors.judul}</span>}
            </div>

            {/* Pesan */}
            <div className="form-group full-width">
              <label htmlFor="pesan">
                Pesan <span>*</span>
              </label>
              <textarea
                id="pesan"
                name="pesan"
                value={form.pesan}
                onChange={handleChange}
                rows={5}
                placeholder="Tulis pesan di sini..."
                className={errors.pesan ? 'error' : ''}
              />
              {errors.pesan && <span className="field-error">{errors.pesan}</span>}
            </div>

            {/* Tombol Submit & Notifikasi */}
            <div className="form-submit-row">
              <button
                type="submit"
                id="btn-kirim"
                className="btn-submit"
                disabled={loading}
              >
                {loading ? '⏳ Mengirim...' : '📨 Kirim Pesan'}
              </button>

              {sukses && (
                <div className="notif-sukses" role="alert">
                  <span className="notif-sukses-icon">✅</span>
                  Pesan berhasil dikirim, terima kasih!
                </div>
              )}
            </div>

          </div>
        </form>
      </div>
    </section>
  )
}

export default FormKontak
