import Header from './components/Header.jsx'
import Content from './components/Content.jsx'
import FormKontak from './components/FormKontak.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      {/* Component Header */}
      <Header />

      {/* Content Website (Home + Tentang) */}
      <Content />

      {/* Form Contact */}
      <FormKontak />

      {/* Component Footer */}
      <Footer />
    </>
  )
}

export default App
