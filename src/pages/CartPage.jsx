import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    selectCartItems,
    selectCartCount,
    selectCartTotal,
} from "../features/cart/cartSlice";

const CartPage = () => {
    const dispatch = useDispatch();

    const cartItems = useSelector(selectCartItems);
    const totalItems = useSelector(selectCartCount);
    const totalAmount = useSelector(selectCartTotal);

    if (cartItems.length === 0) {
        return (
            <div className="max-w-5xl mx-auto p-6">
                <div className="bg-white rounded-lg shadow-md p-10 text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        Your Cart is Empty
                    </h2>

                    <p className="text-gray-500">
                        Add some products to your cart.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-6">
            <h1 className="text-3xl font-bold mb-6">
                Shopping Cart
            </h1>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Cart Items */}
                <div className="md:col-span-2 bg-white rounded-lg shadow-md p-4">
                    {cartItems.map((item) => (
                        <div
                            key={item.id}
                            className="flex flex-col md:flex-row items-center gap-4 border-b py-4"
                        >
                            {/* Product Image */}
                            <Link to={`/product/${item.id}`}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-24 h-24 object-contain"
                                />
                            </Link>

                            {/* Product Info */}
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg">
                                    {item.title}
                                </h3>

                                <p className="text-green-600 font-bold mt-1">
                                    ₹{item.price}
                                </p>
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() =>
                                        dispatch(decreaseQuantity(item.id))
                                    }
                                    className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 cursor-pointer"
                                >
                                    -
                                </button>

                                <span className="font-semibold">
                                    {item.quantity}
                                </span>

                                <button
                                    onClick={() =>
                                        dispatch(increaseQuantity(item.id))
                                    }
                                    className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300 cursor-pointer"
                                >
                                    +
                                </button>
                            </div>

                            {/* Item Total */}
                            <div className="font-bold text-lg">
                                ₹
                                {(item.price * item.quantity).toFixed(2)}
                            </div>

                            {/* Remove */}
                            <button
                                onClick={() =>
                                    dispatch(removeFromCart(item.id))
                                }
                                className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600 cursor-pointer"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="bg-white rounded-lg shadow-md p-5 h-fit">
                    <h2 className="text-2xl font-bold mb-4">
                        Order Summary
                    </h2>

                    <div className="flex justify-between mb-3">
                        <span>Total Items</span>
                        <span>{totalItems}</span>
                    </div>

                    <div className="flex justify-between mb-3">
                        <span>Subtotal</span>
                        <span>₹{totalAmount.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between mb-3">
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>

                    <hr className="my-3" />

                    <div className="flex justify-between font-bold text-xl">
                        <span>Total</span>
                        <span>₹{totalAmount.toFixed(2)}</span>
                    </div>

                    <button
                        className="w-full bg-green-600 text-white py-3 rounded mt-5 hover:bg-green-700 cursor-pointer"
                    >
                        Proceed To Checkout
                    </button>

                    <button
                        onClick={() => dispatch(clearCart())}
                        className="w-full bg-red-500 text-white py-3 rounded mt-3 hover:bg-red-600 cursor-pointer"
                    >
                        Clear Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CartPage;