import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const handleAddToCart = () => {
        dispatch(addToCart(product));
    };

    return (
        <div
            className="
        bg-white
        rounded-xl
        shadow-md
        overflow-hidden
        transition-all
        duration-300
        hover:shadow-2xl
        hover:-translate-y-2
        group
      "
        >
            {/* Product Image */}
            <Link to={`/product/${product.id}`}>
                <div className="h-52 flex items-center justify-center overflow-hidden p-4">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="
              h-40
              object-contain
              transition-transform
              duration-500
              group-hover:scale-110
            "
                    />
                </div>
            </Link>

            {/* Product Info */}
            <div className="p-4">
                <Link to={`/product/${product.id}`}>
                    <h3
                        className="
              font-semibold
              text-gray-800
              line-clamp-2
              min-h-12
              hover:text-blue-600
              transition-colors
              cursor-pointer
            "
                    >
                        {product.title}
                    </h3>
                </Link>

                <p className="text-green-600 text-xl font-bold mt-3">
                    ₹ {product.price}
                </p>

                <button
                    onClick={handleAddToCart}
                    className="
            w-full
            mt-4
            bg-blue-600
            text-white
            py-2
            rounded-lg
            font-medium
            transition-all
            duration-300
            hover:bg-blue-700
            hover:scale-105
            active:scale-95
            cursor-pointer
          "
                >
                    Add To Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;