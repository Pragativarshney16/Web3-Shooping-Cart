function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <div className="relative pt-[100%] bg-gray-50">
        <img
          src={product.image}
          alt={product.title}
          className="absolute inset-0 w-full h-full object-contain p-6"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-medium text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">
          {product.title}
        </h3>

        <p className="text-xl font-semibold text-gray-900 mb-4 mt-auto">
          ${product.price.toFixed(2)} USD
        </p>

        <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors duration-200 font-medium">
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
