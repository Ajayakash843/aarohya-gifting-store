import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from './CartContext';

export default function CartDrawer({ open, onClose }) {
  const { cart, change, remove, subtotal } = useCart();
  const [checkout, setCheckout] = useState(false);
  const closeDrawer = () => {
    setCheckout(false);
    onClose();
  };
  const itemCount = cart.reduce((total, item) => total + item.qty, 0);
  const orderMessage = [
    'Hi AAROHYA, I would like to enquire about this gift order:',
    ...cart.map((item) => `${item.name} × ${item.qty} — ₹${(item.price * item.qty).toLocaleString('en-IN')}`),
    `Estimated subtotal: ₹${subtotal.toLocaleString('en-IN')}`,
    'Please share availability, customization and delivery details.',
  ].join('\n');
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(orderMessage)}`;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
          />
          <motion.aside
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
          >
            <div className="drawer-head">
              <div>
                <p className="eyebrow">{checkout ? 'STEP 02 / ORDER REVIEW' : 'YOUR SELECTION'}</p>
                <h2 id="cart-title">{checkout ? 'Review your order' : `Shopping bag (${itemCount})`}</h2>
              </div>
              <button className="icon-btn" onClick={closeDrawer} aria-label="Close cart">
                <X />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={36} />
                <h3>Your bag is waiting.</h3>
                <p>Discover something thoughtful for someone special.</p>
                <button className="button button-dark" onClick={closeDrawer}>Explore gifts</button>
              </div>
            ) : checkout ? (
              <div className="checkout-pane">
                <button className="checkout-back" onClick={() => setCheckout(false)}>
                  <ArrowLeft size={15} /> Back to your bag
                </button>
                <div className="checkout-intro">
                  <p className="eyebrow">A THOUGHTFUL ORDER, FROM HERE</p>
                  <h3>One last look.</h3>
                  <p>We’ll confirm availability, delivery, customization and final pricing with you directly.</p>
                </div>
                <div className="checkout-items">
                  {cart.map((item) => (
                    <div className="checkout-line" key={item.id}>
                      <img src={item.image} alt="" loading="lazy" decoding="async" />
                      <div>
                        <h4>{item.name}</h4>
                        <span>Qty {item.qty}</span>
                      </div>
                      <strong>₹{(item.price * item.qty).toLocaleString('en-IN')}</strong>
                    </div>
                  ))}
                </div>
                <div className="checkout-delivery">
                  <p className="eyebrow">DELIVERY & PERSONALIZATION</p>
                  <p>Share your occasion, preferred delivery date, location and any branding requirements in your enquiry.</p>
                </div>
                <div className="checkout-total">
                  <span>Estimated subtotal</span>
                  <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
                </div>
                <a className="button button-dark full checkout-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
                  Continue on WhatsApp <ArrowUpRight size={16} />
                </a>
                <p className="fine-print checkout-disclaimer">
                  This enquiry does not place or pay for an order. WhatsApp will open with your item summary; you can choose a contact there.
                </p>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-line" key={item.id}>
                      <img src={item.image} alt="" loading="lazy" decoding="async" />
                      <div className="cart-line-info">
                        <h4>{item.name}</h4>
                        <strong>₹{item.price.toLocaleString('en-IN')}</strong>
                        <div className="qty">
                          <button onClick={() => change(item.id, -1)} aria-label={`Decrease ${item.name} quantity`}>
                            <Minus size={13} />
                          </button>
                          <span>{item.qty}</span>
                          <button onClick={() => change(item.id, 1)} aria-label={`Increase ${item.name} quantity`}>
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                      <button className="remove-btn" onClick={() => remove(item.id)} aria-label={`Remove ${item.name}`}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
                  </div>
                  <p>Shipping and final taxes are calculated after order details are confirmed.</p>
                  <button className="button button-dark full" onClick={() => setCheckout(true)}>
                    Continue to checkout <ArrowUpRight size={16} />
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
