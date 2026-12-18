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
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [toast, setToast] = useState({
    message: "",
    type: "success",
    show: false,
  });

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
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast((prev) => ({
          ...prev,
          show: false,
        }));
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchTerm("");
  };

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

  const showToast = (message, type = "success") => {
    setToast({
      message,
      type,
      show: true,
    });
  };

  // Add or Remove Wishlist
  const handleWishlist = (product) => {
    const isAlreadyAdded = wishlistItems.some((item) => item.id === product.id);

    if (isAlreadyAdded) {
      setWishlistItems(wishlistItems.filter((item) => item.id !== product.id));
      showToast("Removed from wishlist", "error");
    } else {
      setWishlistItems([...wishlistItems, product]);
      showToast("Added to wishlist", "success");
    }
  };

  // Remove from Wishlist
  const handleRemoveFromWishlist = (id) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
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
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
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

      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() =>
            setToast((prev) => ({
              ...prev,
              show: false,
            }))
          }
        />
      )}
    </div>
  );
}

export default App;
