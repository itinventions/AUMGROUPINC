import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { AnimationControllerProvider } from './context/AnimationController';
import { useScrollEffects } from './hooks/useScrollEffects';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { OpeningCurtain } from './components/OpeningCurtain';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SearchPage } from './pages/SearchPage';
import { WishlistPage } from './pages/WishlistPage';
import { BagPage } from './pages/BagPage';
import { CustomJewelleryPage } from './pages/CustomJewelleryPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';
import { AccountPage } from './pages/AccountPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function MainLayout() {
  const { pathname } = useLocation();
  useScrollEffects();
  return (
    <main id="main-content" tabIndex={-1}>
      <div key={pathname} className="page-transition-wrap">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/diamond" element={<CollectionsPage department="Diamond" />} />
          <Route path="/collections/gold" element={<CollectionsPage department="Gold" />} />
          <Route path="/collections/silver" element={<CollectionsPage department="Silver" />} />
          <Route path="/collections/gems" element={<CollectionsPage department="Gems" />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/bag" element={<BagPage />} />
          <Route path="/custom-jewellery" element={<CustomJewelleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/privacy-policy" element={<LegalPage mode="privacy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage mode="terms" />} />
          <Route path="/shipping-and-returns" element={<LegalPage mode="shipping" />} />
          <Route path="/track-order" element={<LegalPage mode="track" />} />
          <Route path="/sitemap" element={<LegalPage mode="sitemap" />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
    </main>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AnimationControllerProvider>
        <StoreProvider>
          <ScrollToTop />
          <OpeningCurtain />
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Header />
          <MainLayout />
          <Footer />
        </StoreProvider>
      </AnimationControllerProvider>
    </BrowserRouter>
  );
}

export default App;
