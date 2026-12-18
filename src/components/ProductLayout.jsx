import "../styles/ProductLayout.css";
import { useState } from "react";
import ProductCard from "./ProductCard";
import products, { categories } from "../data/product";

const ProductLayout = ({
  onAddToCart,
  onWishlist,
  wishlistItems,
  searchTerm,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [priceFilter, setPriceFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all");

  const productsPerPage = 9;

  const filteredProducts = products.filter((product) => {
    // Global Search
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    // Category Filter (only when search is empty)
    const matchesCategory =
      searchTerm.trim() !== "" ||
      selectedCategory === "All Products" ||
      product.category === selectedCategory;

    // Price Filter
    let matchesPrice = true;

    if (priceFilter === "under500") {
      matchesPrice = Number(product.price) < 500;
    } else if (priceFilter === "500-1000") {
      matchesPrice =
        Number(product.price) >= 500 && Number(product.price) <= 1000;
    } else if (priceFilter === "1000-2000") {
      matchesPrice =
        Number(product.price) > 1000 && Number(product.price) <= 2000;
    } else if (priceFilter === "above2000") {
      matchesPrice = Number(product.price) > 2000;
    }

    // Rating Filter
    const matchesRating =
      ratingFilter === "all" || Number(product.rating) >= Number(ratingFilter);

    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "lowToHigh") {
      return Number(a.price) - Number(b.price);
    }

    if (sortBy === "highToLow") {
      return Number(b.price) - Number(a.price);
    }

    if (sortBy === "topRated") {
      return Number(b.rating) - Number(a.rating);
    }

    return 0;
  });

  // Calculate pagination
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = sortedProducts.slice(
    startIndex,
    startIndex + productsPerPage,
  );

  return (
    <div className="product-layout">
      {/* Categories Sidebar */}
      <aside className="category-sidebar">
        <h3>Categories</h3>

        <ul className="category-list">
          {categories.map((category) => (
            <li
              key={category}
              className={selectedCategory === category ? "active" : ""}
              onClick={() => {
                setSelectedCategory(category);
                setCurrentPage(1);
              }}
            >
              {category}
            </li>
          ))}
        </ul>
        <div className="filter-section">
          <h3>Filters</h3>

          {/* Price Filter */}
          <div className="filter-group">
            <h4>Price</h4>

            <select
              value={priceFilter}
              onChange={(e) => {
                setPriceFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">All Prices</option>
              <option value="under500">Under ₹500</option>
              <option value="500-1000">₹500 - ₹1,000</option>
              <option value="1000-2000">₹1,000 - ₹2,000</option>
              <option value="above2000">Above ₹2,000</option>
            </select>
          </div>

          {/* Rating Filter */}
          <div className="filter-group">
            <h4>Rating</h4>

            <select
              value={ratingFilter}
              onChange={(e) => {
                setRatingFilter(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">All Ratings</option>
              <option value="4">4★ & Above</option>
              <option value="3">3★ & Above</option>
              <option value="2">2★ & Above</option>
            </select>
          </div>

          <button
            className="clear-filter"
            onClick={() => {
              setPriceFilter("all");
              setRatingFilter("all");
              setCurrentPage(1);
            }}
          >
            Clear Filters
          </button>
        </div>
      </aside>

      {/* Main Product Section */}
      <main className="product-section">
        <div className="product-heading">
          <div>
            <h2>Our Products</h2>
            <p>Discover products you'll love</p>
          </div>
          <div className="sort-dropdown">
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="">Sort By</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="topRated">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {currentProducts.length > 0 ? (
          <div className="product-grid">
            {currentProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onWishlist={onWishlist}
                wishlistItems={wishlistItems}
              />
            ))}
          </div>
        ) : (
          <div className="no-products">
            <h2>No Products Found!</h2>
            <p>Try searching with a different product name.</p>
          </div>
        )}

        {/* Pagination */}
        <div className="pagination" role="navigation" aria-label="Pagination">
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNumber = index + 1;
            const isActive = currentPage === pageNumber;

            return (
              <button
                key={pageNumber}
                type="button"
                className={`page-btn ${isActive ? "active" : ""}`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setCurrentPage(pageNumber)}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default ProductLayout;
