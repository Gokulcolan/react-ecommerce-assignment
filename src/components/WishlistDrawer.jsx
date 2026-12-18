import { X, Heart, Trash2, ShoppingCart } from "lucide-react";
import "../styles/WishlistDrawer.css";

const WishlistDrawer = ({
  isOpen,
  onClose,
  wishlistItems,
  onRemove,
  onAddToCart,
}) => {
  const handleAddToCart = (item) => {
    onAddToCart(item);
    onClose();
  };
  return (
    <>
      {/* Overlay */}
      <div
        className={`wishlist-overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
      />

      {/* Wishlist Drawer */}
      <div className={`wishlist-drawer ${isOpen ? "open" : ""}`}>
        <div className="wishlist-header">
          <h2>
            <Heart size={22} />
            My Wishlist ({wishlistItems.length})
          </h2>

          <button onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="empty-wishlist">
            <Heart size={45} />
            <h3>Your Wishlist is Empty</h3>
            <p>Add your favourite products here.</p>
          </div>
        ) : (
          <>
            <div className="wishlist-items">
              {wishlistItems.map((item) => (
                <div className="wishlist-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="wishlist-item-details">
                    <h3>{item.name}</h3>
                    <p>₹{item.price}</p>
                    <button
                      className="wishlist-add-cart"
                      onClick={() => handleAddToCart(item)}
                    >
                      <ShoppingCart size={16} />
                      Add To Cart
                    </button>
                  </div>

                  <button
                    className="remove-wishlist"
                    onClick={() => onRemove(item.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default WishlistDrawer;
