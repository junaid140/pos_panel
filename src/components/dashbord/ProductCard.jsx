import React, { useEffect, useState } from "react";
import { AllProducts } from "../../api/receptionEndPoints";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../../redux/ProductSlice";
import { FaArrowDown } from "react-icons/fa";
import Loader from "./Loader";
import { addToCart } from "../../redux/CartSlice";

function ProductCard() {
  const { searchedProducts, refresh } = useSelector((state) => state.product);
  const { selectedCategory, selectedSubCategory } = useSelector(
    (state) => state.category
  );
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  // Filtering logic
  const filteredProducts = searchedProducts.filter((p) => {
    if (selectedCategory === "All") return true;
   if (selectedSubCategory === "All") {
  return p.category.name.toLowerCase() === selectedCategory.toLowerCase();
}

return (
  p.category.name.toLowerCase() === selectedCategory.toLowerCase() &&
  p.subCategory.toLowerCase() === selectedSubCategory.toLowerCase()
);
  });

  // Fetch products
  const getAllProducts = async () => {
    try {
      setLoading(true);
      const res = await AllProducts();
      dispatch(setProducts(res.data.data));
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllProducts();
  }, [refresh]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="w-11/12 mx-auto mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3   gap-6">
      {filteredProducts.length === 0 ? (
        <p className="col-span-full text-center text-gray-500">
          No products found
        </p>
      ) : (
        filteredProducts.map((p, i) => {
          const discountedPrice = (
            p.price - (p.price * p.discount) / 100
          ).toFixed(2);

          return (
            <div
              key={i}
              onClick={() => dispatch(addToCart(p))}
              className="group cursor-pointer rounded-xl bg-white shadow hover:shadow-lg transition 
                         flex flex-col overflow-hidden border border-gray-100"
            >
              {/* Image Section */}
              <div className="relative">
                <img
                  src={p.productImage}
                  alt={p.name}
                  className="w-full h-40 sm:h-48 object-cover rounded-t-xl 
                             transition-transform duration-500 group-hover:scale-105"
                />
                {p.discount > 0 && (
                  <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded-md">
                    -{p.discount}%
                  </span>
                )}
              </div>

              {/* Info Section */}
              <div className="flex flex-col items-center text-center p-3 gap-1 flex-grow">
                {/* Name */}
                <h3 className="text-sm sm:text-base font-semibold text-gray-800 line-clamp-2">
                  {p.name}
                </h3>

                {/* Price */}
                <div className="flex items-center gap-2 mt-1">
                  {p.discount > 0 && (
                    <span className="text-xs text-gray-400 line-through">
                      {Math.round(p.price)}
                    </span>
                  )}
                  <span className="text-lg font-bold text-orange-500">
                    {Math.round(discountedPrice)}
                  </span>
                </div>

                {/* Stock */}
                <div className="text-xs sm:text-sm text-gray-600 flex items-center gap-2 mt-1">
                  Stock:{" "}
                  <span
                    className={`flex items-center gap-1 font-medium ${
                      p.stock <= 5 ? "text-red-500" : "text-green-600"
                    }`}
                  >
                    {p.stock <= 5 && <FaArrowDown />}
                    {p.stock}
                  </span>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default ProductCard;