import { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Minus, Plus, Search, SlidersHorizontal } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { CTA } from '../components/Sections';

const readyMadeFestiveIds = [1, 8, 9, 10];
const currency = (amount) => `₹${amount.toLocaleString('en-IN')}`;

const configs = {
  '/festive-combos': {
    title: 'A season of thoughtful celebrations.',
    eyebrow: 'THE FESTIVE EDIT',
    desc: 'Celebrate every tradition with beautifully considered hampers, made for sharing joy.',
    image: 'photo-1607344645866-009c320b63e0',
    category: 'Festive Combos',
    items: ['Festive Treat Box', 'Traditional Celebration Box', 'Corporate Festive Hamper', 'Royal Festive Hamper'],
    listingTitle: 'Ready-made festive combos',
  },
  '/snacks-combos': {
    title: 'A little joy in every bite.',
    eyebrow: 'THE SNACKS COLLECTION',
    desc: 'Thoughtful assortments for tea breaks, team treats and everyday moments worth celebrating.',
    image: 'photo-1490645935967-10de6ba17061',
    category: 'Snacks Combos',
    items: ['Mini Snack Box', 'Office Munch Box', 'Healthy Snack Box', 'Tea-Time Combo', 'Premium Snack Box', 'Chocolate Hampers'],
  },
  '/premium-gifts': {
    title: 'The art of giving, elevated.',
    eyebrow: 'THE EXECUTIVE EDIT',
    desc: 'Distinctive desk companions and premium essentials for people who make a difference.',
    image: 'photo-1544816155-12df9643f363',
    category: 'Premium Gifts',
    items: ['Executive Gift Box', 'Tech Lover Box', 'Work Desk Gift Box', 'Smart Office Box', 'Luxury Executive Box', 'Premium Corporate Accessories'],
  },
  '/custom-gifts': {
    title: 'A gift that feels like yours.',
    eyebrow: 'THE PERSONAL TOUCH',
    desc: 'Make your brand part of the moment with personalized gifts and merchandise, thoughtfully finished.',
    image: 'photo-1513519245088-0e12902e5a38',
    category: 'Custom Gifts',
    items: ['Customized Coffee Mugs', 'Branded Office Kits', 'Personalized Welcome Kits', 'Custom T-shirts', 'Branded Bottles', 'Personalized Notebooks'],
  },
};

function FestiveHamperBuilder() {
  const [quantities, setQuantities] = useState({});
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const builderProducts = products.filter((product) => !readyMadeFestiveIds.includes(product.id));
  const selectedProducts = builderProducts.filter((product) => quantities[product.id]);
  const total = selectedProducts.reduce((sum, product) => sum + product.price * quantities[product.id], 0);

  function setProductQuantity(productId, quantity) {
    setQuantities((current) => {
      const next = { ...current };
      if (quantity > 0) next[productId] = quantity;
      else delete next[productId];
      return next;
    });
  }

  function submitEnquiry(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section className="festive-hamper-section" aria-labelledby="festive-hamper-title">
      <div className="festive-hamper-heading">
        <p className="eyebrow">PERSONALIZE YOUR GIFT</p>
        <h2 id="festive-hamper-title">Build your own festive hamper</h2>
        <p>Choose thoughtful additions, set quantities and create a hamper that feels entirely your own.</p>
      </div>
      <div className="festive-hamper-layout">
        <div className="festive-hamper-products">
          <div className="festive-hamper-products-heading">
            <div>
              <p className="eyebrow">CURATE YOUR SELECTION</p>
              <h3>Choose your products</h3>
            </div>
            <span>{selectedProducts.length} selected</span>
          </div>
          <div className="festive-hamper-product-list">
            {builderProducts.map((product) => {
              const quantity = quantities[product.id] || 0;
              return (
                <div className="festive-hamper-product" key={product.id}>
                  <label className="festive-hamper-choice">
                    <input
                      type="checkbox"
                      checked={quantity > 0}
                      onChange={(event) => setProductQuantity(product.id, event.target.checked ? 1 : 0)}
                    />
                    <span className="festive-hamper-check" aria-hidden="true">
                      {quantity > 0 && <CheckCircle2 size={17} />}
                    </span>
                    <span className="festive-hamper-product-name">
                      <strong>{product.name}</strong>
                      <small>{product.category}</small>
                    </span>
                  </label>
                  <strong className="festive-hamper-price">{currency(product.price)}</strong>
                  {quantity > 0 && (
                    <div className="festive-hamper-quantity" aria-label={`${product.name} quantity`}>
                      <button
                        type="button"
                        aria-label={`Decrease ${product.name} quantity`}
                        disabled={quantity <= 1}
                        onClick={() => setProductQuantity(product.id, quantity - 1)}
                      >
                        <Minus size={13} />
                      </button>
                      <span>{quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${product.name} quantity`}
                        onClick={() => setProductQuantity(product.id, quantity + 1)}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <form className="festive-hamper-form" onSubmit={submitEnquiry}>
          <p className="eyebrow">YOUR FESTIVE ENQUIRY</p>
          <h3>Make it personal.</h3>
          {sent ? (
            <div className="festive-hamper-success" role="status">
              <CheckCircle2 size={34} />
              <h4>Thank you for your enquiry.</h4>
              <p>Your custom hamper request has been captured in this demo. Connect a backend or form service to receive submissions.</p>
              <button type="button" className="button button-dark" onClick={() => setSent(false)}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <>
              <div className="festive-hamper-summary">
                {selectedProducts.length ? selectedProducts.map((product) => (
                  <div key={product.id}>
                    <span>{product.name} × {quantities[product.id]}</span>
                    <strong>{currency(product.price * quantities[product.id])}</strong>
                  </div>
                )) : <p>Select products to start building your hamper.</p>}
                <div className="festive-hamper-total">
                  <span>Estimated total</span>
                  <strong>{currency(total)}</strong>
                </div>
              </div>
              <label className="festive-hamper-field">
                Your name *
                <input required name="name" autoComplete="name" placeholder="Full name" />
              </label>
              <label className="festive-hamper-field">
                Email address *
                <input required type="email" name="email" autoComplete="email" placeholder="you@company.com" />
              </label>
              <label className="festive-hamper-field">
                Personalised message
                <textarea
                  name="message"
                  rows="3"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Add a note for the recipient..."
                />
              </label>
              <button className="button button-dark festive-hamper-submit" type="submit" disabled={!selectedProducts.length}>
                Submit custom hamper enquiry <ArrowUpRight size={16} />
              </button>
              <p className="festive-hamper-disclaimer">Your selection is an enquiry only; final pricing and availability will be confirmed by our team.</p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

export default function Collection({ path, onQuickView }) {
  const c = configs[path];
  const [sort, setSort] = useState('featured');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const list = useMemo(() => {
    const source = path === '/festive-combos'
      ? products.filter((product) => readyMadeFestiveIds.includes(product.id))
      : products.filter((product) => product.category === c.category);
    let items = source.filter((product) => product.name.toLowerCase().includes(query.toLowerCase()));
    if (filter === 'Under ₹500') items = items.filter((product) => product.price < 500);
    if (filter === '₹500 and above') items = items.filter((product) => product.price >= 500);
    if (sort === 'low') items = [...items].sort((a, b) => a.price - b.price);
    if (sort === 'high') items = [...items].sort((a, b) => b.price - a.price);
    return items;
  }, [c.category, filter, path, query, sort]);

  return (
    <main>
      <section className="collection-hero">
        <div className="collection-hero-copy">
          <p className="eyebrow gold-text">AAROHYA / {c.eyebrow}</p>
          <h1>{c.title}</h1>
          <p>{c.desc}</p>
          {path === '/festive-combos' && (
            <div className="hero-actions collection-hero-actions">
              <a className="button button-gold" href="#ready-made-combos">
                Explore festive combos <ArrowUpRight size={16} />
              </a>
              <a className="button button-outline-light" href="#build-your-own-hamper">
                Build your own hamper <ArrowUpRight size={16} />
              </a>
            </div>
          )}
          <span className="collection-count">CURATED WITH CARE · {c.items.length} GIFTING IDEAS</span>
        </div>
        <div className="collection-hero-image">
          <img
            src={`https://images.unsplash.com/${c.image}?auto=format&fit=crop&w=1300&q=90`}
            alt={`${c.category} curated gift collection`}
          />
        </div>
      </section>
      <section className="section collection-listing" id="ready-made-combos">
        <div className="listing-heading">
          <div>
            <p className="eyebrow">FIND YOUR FAVOURITE</p>
            <h2>{c.listingTitle || 'Explore the collection.'}</h2>
          </div>
          <span>{list.length} items</span>
        </div>
        <div className="filterbar">
          <label className="search-field">
            <Search size={17} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search this collection" aria-label="Search collection" />
          </label>
          <label className="select-field">
            <SlidersHorizontal size={16} />
            <select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter by price">
              <option>All</option>
              <option>Under ₹500</option>
              <option>₹500 and above</option>
            </select>
          </label>
          <label className="select-field">
            <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
              <option value="featured">Sort: Featured</option>
              <option value="low">Price: Low to high</option>
              <option value="high">Price: High to low</option>
            </select>
          </label>
        </div>
        {list.length ? (
          <div className="product-grid">
            {list.map((product) => <ProductCard key={product.id} product={product} onQuickView={onQuickView} />)}
          </div>
        ) : (
          <div className="no-results">No gifts match that search. Try another name or clear the filter.</div>
        )}
      </section>
      {path === '/festive-combos' && <div id="build-your-own-hamper"><FestiveHamperBuilder /></div>}
      <section className="section">
        <CTA
          title="A collection made for your people."
          copy="Need a larger quantity or a personal touch? Tell us what you have in mind."
          button="Enquire about this collection"
          to="/bulk-orders"
        />
      </section>
    </main>
  );
}
