import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from '@/components/Layout'
import HomePage from '@/pages/HomePage'
import LeistungenPage from '@/pages/LeistungenPage'
import ProjektePage from '@/pages/ProjektePage'
import ProjektDetailPage from '@/pages/ProjektDetailPage'
import UeberUnsPage from '@/pages/UeberUnsPage'
import KontaktPage from '@/pages/KontaktPage'
import ImpressumPage from '@/pages/ImpressumPage'

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/leistungen" element={<LeistungenPage />} />
          <Route path="/projekte" element={<ProjektePage />} />
          <Route path="/projekte/:slug" element={<ProjektDetailPage />} />
          <Route path="/ueber-uns" element={<UeberUnsPage />} />
          <Route path="/kontakt" element={<KontaktPage />} />
          <Route path="/impressum" element={<ImpressumPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
