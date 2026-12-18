import { Search, ShoppingCart, Heart } from "lucide-react";
import "../styles/Header.css";
import Logo from "../assets/technosport_logo.png";

const Header = ({
  cartItems,
  onCartClick,
  wishlistItems,
  onWishlistClick,
  searchTerm,
  setSearchTerm,
}) => {
  return (
    <header className="header">
      {/* Logo */}
      <div className="logo">
        <img src={Logo} alt="TechnoSport Logo" className="logo-img" />
      </div>

      {/* Right side */}
      <div className="header-right">
        {/* Search */}
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Cart */}
        <button
          className="header-icon cart-header-button"
          onClick={onCartClick}
        >
          <ShoppingCart size={24} />
          <span>Cart</span>

          <span className="cart-count">
            {cartItems.reduce((total, item) => total + item.quantity, 0)}
          </span>
        </button>

        {/* Wishlist */}
        <button className="header-icon" onClick={onWishlistClick}>
          <Heart size={24} />
          <span>Wishlist</span>

          <span className="cart-count">{wishlistItems.length}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
