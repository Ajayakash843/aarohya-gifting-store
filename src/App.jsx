import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { CartProvider, useCart } from './components/CartContext';
import Home from './pages/Home';
import Services from './pages/Services';
import Collection from './pages/Collection';
import BulkOrders from './pages/BulkOrders';
import Contact from './pages/Contact';
import { products } from './data/products';

function QuickView({ product, onClose, onAdd }) {
  if (!product) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="quick-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close icon-btn" onClick={onClose} aria-label="Close quick view">
          <X />
        </button>
        <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
        <div>
          <p className="eyebrow">{product.category}</p>
          <h2 id="quick-view-title">{product.name}</h2>
          <p>{product.description}</p>
          <strong>₹{product.price.toLocaleString('en-IN')}</strong>
          <button className="button button-dark quick-add" onClick={() => onAdd(product)}>
            Add to shopping bag <ArrowUpRight size={16} />
          </button>
          <p className="fine-print">
            Product imagery and sample pricing are illustrative and can be updated in the product data.
          </p>
        </div>
      </div>
    </div>
  );
}

function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const matches = products.filter((product) =>
    `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase())
  );
  const productPath = {
    'Festive Combos': '/festive-combos',
    'Snacks Combos': '/snacks-combos',
    'Premium Gifts': '/premium-gifts',
    'Custom Gifts': '/custom-gifts',
  };

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="search-modal" role="dialog" aria-modal="true" aria-label="Search gifts" onClick={(event) => event.stopPropagation()}>
        <div className="search-modal-head">
          <Search />
          <input
            autoFocus
            placeholder="Search gifts and collections..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button className="icon-btn" onClick={onClose} aria-label="Close search">
            <X />
          </button>
        </div>
        {query && (
          <div className="search-results">
            {matches.length ? (
              matches.map((product) => (
                <button
                  key={product.id}
                  onClick={() => {
                    onClose();
                    navigate(productPath[product.category] || '/');
                  }}
                >
                  <img src={product.image} alt="" loading="lazy" />
                  <span>
                    {product.name}
                    <small>{product.category}</small>
                  </span>
                  <b>₹{product.price.toLocaleString('en-IN')}</b>
                </button>
              ))
            ) : (
              <p>No matching gifts found.</p>
            )}
          </div>
        )}
        <p className="fine-print">Try “hamper”, “snacks” or “executive”.</p>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function Layout() {
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const location = useLocation();
  const { add } = useCart();

  useEffect(() => {
    const titleMap = {
      '/': 'AAROHYA | Gifting & Experiences',
      '/services': 'Corporate Gifting Services | AAROHYA',
      '/festive-combos': 'Festive Gift Hampers | AAROHYA',
      '/snacks-combos': 'Premium Snack Combos | AAROHYA',
      '/premium-gifts': 'Executive Premium Gifts | AAROHYA',
      '/custom-gifts': 'Personalized Custom Gifts | AAROHYA',
      '/bulk-orders': 'Corporate Bulk Gifting | AAROHYA',
      '/contact': 'Contact AAROHYA',
    };
    document.title = titleMap[location.pathname] || 'AAROHYA | Gifting & Experiences';
  }, [location.pathname]);

  return (
    <>
      <ScrollToTop />
      <Header onCart={() => setCartOpen(true)} onSearch={() => setSearchOpen(true)} />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.24 }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home onQuickView={setQuickViewProduct} />} />
            <Route path="/services" element={<Services />} />
            <Route path="/festive-combos" element={<Collection path="/festive-combos" onQuickView={setQuickViewProduct} />} />
            <Route path="/snacks-combos" element={<Collection path="/snacks-combos" onQuickView={setQuickViewProduct} />} />
            <Route path="/premium-gifts" element={<Collection path="/premium-gifts" onQuickView={setQuickViewProduct} />} />
            <Route path="/custom-gifts" element={<Collection path="/custom-gifts" onQuickView={setQuickViewProduct} />} />
            <Route path="/bulk-orders" element={<BulkOrders />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="*"
              element={
                <main className="not-found">
                  <p className="eyebrow">404 / PAGE NOT FOUND</p>
                  <h1>That page has wandered off.</h1>
                  <a href="/" className="button button-dark">
                    Return home <ArrowUpRight />
                  </a>
                </main>
              }
            />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <QuickView
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAdd={(product) => {
          add(product);
          setQuickViewProduct(null);
          setCartOpen(true);
        }}
      />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Layout />
      </BrowserRouter>
    </CartProvider>
  );
}
