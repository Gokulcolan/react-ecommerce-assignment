import { useEffect, useState } from "react";
import "./App.css";
import Banner from "./components/Banner";
import Header from "./components/Header";
import ProductLayout from "./components/ProductLayout";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import Toast from "./components/Toast";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (isCartOpen || isWishlistOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isCartOpen, isWishlistOpen]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Add to Cart
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingProduct = prevItems.find((item) => item.id === product.id);

      if (existingProduct) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...prevItems, { ...product, quantity: 1 }];
    });

    setIsCartOpen(true);
  };

  // Remove from Cart
  const handleRemoveFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Add or Remove Wishlist
  const handleWishlist = (product) => {
    const isAlreadyAdded = wishlistItems.some((item) => item.id === product.id);

    if (isAlreadyAdded) {
      setWishlistItems((prevItems) =>
        prevItems.filter((item) => item.id !== product.id),
      );

      setToast({
        message: "Product removed from wishlist",
        type: "info",
      });
    } else {
      setWishlistItems((prevItems) => [...prevItems, product]);

      setToast({
        message: "Product added to wishlist successfully!",
        type: "success",
      });
    }
  };

  // Remove from Wishlist
  const handleRemoveFromWishlist = (id) => {
    setWishlistItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  return (
    <div className="app">
      <Header
        cartItems={cartItems}
        onCartClick={() => setIsCartOpen(true)}
        wishlistItems={wishlistItems}
        onWishlistClick={() => setIsWishlistOpen(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Banner />

      <ProductLayout
        onAddToCart={handleAddToCart}
        onWishlist={handleWishlist}
        wishlistItems={wishlistItems}
        searchTerm={searchTerm}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onRemove={handleRemoveFromCart}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemove={handleRemoveFromWishlist}
        onAddToCart={handleAddToCart}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      
    </div>
  );
}

export default App;
