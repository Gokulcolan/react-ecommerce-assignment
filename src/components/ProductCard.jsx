import { useState } from "react";
import { Heart, Eye, ShoppingCart, X } from "lucide-react";
import Modal from "./Modal";
import "../styles/ProductCard.css";

const ProductCard = ({ product, onAddToCart, onWishlist, wishlistItems }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const handleView = () => {
    setShowDetails(true);
  };

  const handleAddToCart = () => {
    onAddToCart(product);
    setShowDetails(false);
  };

  return (
    <div className="product-card">
      {/* Product Image */}
      <div className="product-image-container">
        {product.discount && (
          <span className="discount-badge">-{product.discount}%</span>
        )}

        <img src={product.image} alt={product.name} className="product-image" />

        {/* Hover Actions */}
        <div className="product-actions">
          <button
            className="action-icon"
            onClick={() => {
              handleWishlist();
              onWishlist(product);
            }}
          >
            <Heart
              size={20}
              className={isWishlisted ? "heart-icon wishlisted" : "heart-icon"}
              fill={isWishlisted ? "red" : "none"}
              color={isWishlisted ? "red" : "currentColor"}
            />
          </button>

          <button className="select-option" onClick={handleAddToCart}>
            <ShoppingCart size={15} />
            <span>Add To Cart</span>
          </button>

          <button
            className="action-icon"
            onClick={handleView}
            aria-label="View product details"
          >
            <Eye size={18} />
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>

        <div className="product-rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={
                star <= Math.round(product.rating) ? "star active" : "star"
              }
            >
              ★
            </span>
          ))}
        </div>

        <div className="product-price">
          <span className="current-price">₹{product.price}</span>

          {product.originalPrice && (
            <span className="original-price">₹{product.originalPrice}</span>
          )}
        </div>
      </div>

      <Modal isOpen={showDetails} onClose={() => setShowDetails(false)}>
        <div className="quick-view-content">
          {/* Left side - Image */}
          <div className="quick-view-image">
            <img src={product.image} alt={product.name} />
          </div>

          {/* Right side - Product details */}
          <div className="quick-view-details">
            <p>{product.category}</p>

            <h2>{product.name}</h2>

            <div>⭐ {product.rating} / 5</div>

            <div className="quick-view-price">
              <span>₹{product.price}</span>
              {product.originalPrice && <del>₹{product.originalPrice}</del>}
            </div>

            <p>
              Explore this amazing product. Add it to your cart and enjoy
              shopping!
            </p>

            <div className="quick-view-buttons">
              <button className="quick-view-cart" onClick={handleAddToCart}>
                <ShoppingCart size={18} />
                Add To Cart
              </button>

              <button className="quick-view-cart buy-now">Buy Now</button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ProductCard;
