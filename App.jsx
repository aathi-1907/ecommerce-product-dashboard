
import { useState } from "react";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import products from "./data/products";

function App() {
  const [category, setCategory] = useState("All");
  const [stock, setStock] = useState("All");

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      category === "All" || product.category === category;

    const stockMatch =
      stock === "All" ||
      (stock === "In Stock" && product.inStock) ||
      (stock === "Sold Out" && !product.inStock);

    return categoryMatch && stockMatch;
  });

  return (
    <div className="min-h-screen w-full flex flex-col bg-slate-100">
      <Header />

      <main className="w-full max-w-7xl mx-auto flex-1 px-4 sm:px-6 lg:px-8 py-8">

        <div className="text-center mb-8">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest">
            Welcome to our store
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-2">
            Discover Our Products
          </h2>

          <p className="text-gray-500 mt-2">
            Find your favourite products at the best prices.
          </p>
        </div>

        {/* Filters */}
        <div className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-4 sm:p-5 mb-8">
          <h3 className="font-bold text-gray-800 mb-4">
            Filter Products
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-200 rounded-xl p-3 bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Books">Books</option>
            </select>

            <select
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full border border-gray-200 rounded-xl p-3 bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Stock</option>
              <option value="In Stock">In Stock</option>
              <option value="Sold Out">Sold Out</option>
            </select>

          </div>
        </div>

        {/* Product Heading */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold text-gray-800">
            All Products
          </h3>

          <span className="text-sm text-gray-500">
            {filteredProducts.length} Products
          </span>
        </div>

        {/* Product Cards */}
        <ProductList products={filteredProducts} />

      </main>

      <Footer />
    </div>
  );
}

export default App;
