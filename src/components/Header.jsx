import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Search, UserRound, ShoppingBag } from 'lucide-react';
import { useCart } from './CartContext';

const links = [
  ['Home', '/'],
  ['Corporate Gifting', '/services'],
  ['Festive Combos', '/festive-combos'],
  ['Snacks Combos', '/snacks-combos'],
  ['Premium Gifts', '/premium-gifts'],
  ['Custom Gifts', '/custom-gifts'],
  ['Bulk Orders', '/bulk-orders'],
  ['Contact Us', '/contact'],
];

export default function Header({ onCart, onSearch }) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  return (
    <header className="site-header">
      <div className="header-inner">
        <button
          className="icon-btn mobile-menu"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((isOpen) => !isOpen)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span>AAROHYA</span>
          <small>GIFTING &amp; EXPERIENCES</small>
        </Link>
        <nav id="primary-navigation" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
          {links.map(([name, path]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)} end={path === '/'}>
              {name}
            </NavLink>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" aria-label="Search products" onClick={onSearch}>
            <Search />
          </button>
          <Link className="icon-btn account-btn" aria-label="Contact and enquiries" to="/contact">
            <UserRound />
          </Link>
          <button className="icon-btn bag-btn" aria-label={`Shopping bag, ${count} items`} onClick={onCart}>
            <ShoppingBag />
            {count > 0 && <i>{count}</i>}
          </button>
          <Link className="button button-gold header-quote" to="/bulk-orders">
            Get Bulk Quote <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
