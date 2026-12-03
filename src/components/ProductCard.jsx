import { useState } from 'react';
import { Check, Eye, Plus } from 'lucide-react';
import { useCart } from './CartContext';

export default function ProductCard({ product, onQuickView }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  function addProduct() {
    add(product);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className="product-card">
      <button
        className="product-image"
        onClick={() => onQuickView(product)}
        aria-label={`Quick view ${product.name}`}
      >
        <img src={product.image} alt={product.name} loading="lazy" decoding="async" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <span className="quick-view"><Eye size={15} /> Quick view</span>
      </button>
      <div className="product-info">
        <div>
          <p className="product-category">{product.category}</p>
          <h3>{product.name}</h3>
          <p className="product-desc">{product.description}</p>
        </div>
        <div className="product-buy">
          <div>
            <strong>₹{product.price.toLocaleString('en-IN')}</strong>
            {product.oldPrice && <del>₹{product.oldPrice.toLocaleString('en-IN')}</del>}
          </div>
          <button
            className="add-button"
            onClick={addProduct}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? <Check size={17} /> : <Plus size={17} />}
            <span>{added ? 'Added' : 'Add'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
