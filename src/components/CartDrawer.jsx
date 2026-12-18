
import { X, Trash2, ShoppingCart } from "lucide-react";
import "../styles/CartDrawer.css";

const CartDrawer = ({ isOpen, onClose, cartItems, onRemove }) => {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? "show" : ""}`}
        onClick={onClose}
      />

      <div className={`cart-drawer ${isOpen ? "open" : ""}`}>
        <div className="cart-drawer-header">
          <h2>Shopping Cart ({cartItems.reduce(
            (total, item) => total + item.quantity, 0
          )})</h2>

          <button onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <ShoppingCart size={45} />
            <h3>Your cart is empty</h3>
            <p>Add some products to your cart.</p>
          </div>
        ) : (
          <>
            <div className="cart-drawer-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-details">
                    <h3>{item.name}</h3>
                    <p>₹{item.price}</p>
                    <span>Quantity: {item.quantity}</span>
                  </div>

                  <button
                    className="remove-cart-item"
                    onClick={() => onRemove(item.id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-drawer-footer">
              <h3>
                Total: ₹{totalPrice.toLocaleString("en-IN")}
              </h3>

              <button className="checkout-btn">
                Proceed To Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
