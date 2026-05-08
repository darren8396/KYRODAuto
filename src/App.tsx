import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AgentWidget from './components/AgentWidget';
import Home from './pages/Home';
import Services from './pages/Services';
import Contact from './pages/Contact';

// Lazy-load Shop (bundle-dynamic-imports rule)
const Shop = lazy(() => import('./pages/Shop'));

function ShopFallback() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-display)',
        fontSize: '0.75rem',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'var(--silver-dim)',
      }}
    >
      Loading Shop…
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/shop"
          element={
            <Suspense fallback={<ShopFallback />}>
              <Shop />
            </Suspense>
          }
        />
        {/* Catch-all → Home */}
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <AgentWidget />
    </BrowserRouter>
  );
}

