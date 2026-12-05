
function ProductCard({ product }) {
  return (
    <div className="group w-full min-w-0 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1">

      {/* Product Image */}
      <div className="relative w-full h-52 sm:h-60 overflow-hidden bg-gray-100">

        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Stock Badge */}
        <span
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold ${
            product.inStock
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {product.inStock ? "In Stock" : "Sold Out"}
        </span>

      </div>

      {/* Product Details */}
      <div className="p-4 sm:p-5">

        <p className="text-xs uppercase tracking-wider text-blue-600 font-bold">
          {product.category}
        </p>

        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mt-2">
          {product.title}
        </h2>

        <div className="flex items-center justify-between flex-wrap gap-2 mt-4">

          <p className="text-xl font-bold text-blue-700">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          {product.price > 1000 && (
            <span className="text-xs bg-orange-100 text-orange-600 font-bold px-2 py-1 rounded-full">
              ⭐ Premium
            </span>
          )}

        </div>

        {/* Availability */}
        <div className="border-t border-gray-100 mt-4 pt-3">

          <p
            className={`text-sm font-semibold ${
              product.inStock
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {product.inStock
              ? "✓ Ready to buy"
              : "✕ Currently unavailable"}
          </p>

        </div>

      </div>
    </div>
  );
}

export default ProductCard;
