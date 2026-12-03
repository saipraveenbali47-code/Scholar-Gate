import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { AppProvider } from './context/AppContext';
import { About } from './pages/About';
import { FAQ } from './pages/FAQ';
import { FindScholarships } from './pages/FindScholarships';
import { Home } from './pages/Home';
import { SavedScholarships } from './pages/SavedScholarships';
import { ScholarshipCatalog } from './pages/ScholarshipCatalog';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/find-scholarships" element={<FindScholarships />} />
            <Route path="/scholarships" element={<ScholarshipCatalog />} />
            <Route path="/saved" element={<SavedScholarships />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/about" element={<About />} />

            {/* Friendly redirects for legacy multi-page paths */}
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/find-scholarships.html" element={<Navigate to="/find-scholarships" replace />} />
            <Route path="/scholarships.html" element={<Navigate to="/scholarships" replace />} />
            <Route path="/saved.html" element={<Navigate to="/saved" replace />} />
            <Route path="/faq.html" element={<Navigate to="/faq" replace />} />
            <Route path="/about.html" element={<Navigate to="/about" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;

