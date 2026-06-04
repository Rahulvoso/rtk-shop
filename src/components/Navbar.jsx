import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";

const Navbar = () => {
    const count = useSelector((state) =>
        state.cart.items.reduce(
            (sum, item) => sum + item.quantity,
            0
        )
    );

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-3">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-4">

                    <Link
                        to="/"
                        className="text-2xl font-bold text-white"
                    >
                        🛒 RTK Shop
                    </Link>

                    <div className="w-full lg:flex-1 lg:max-w-2xl">
                        <SearchBar />
                    </div>

                    <div className="flex items-center gap-6">
                        <Link
                            to="/"
                            className="hover:text-yellow-400 transition"
                        >
                            Home
                        </Link>

                        <Link
                            to="/cart"
                            className="relative hover:text-yellow-400 transition"
                        >
                            Cart

                            {count > 0 && (
                                <span
                                    className="
                absolute
                -top-2
                -right-4
                bg-red-500
                text-white
                text-xs
                min-w-5
                h-5
                flex
                items-center
                justify-center
                rounded-full
                px-1
              "
                                >
                                    {count}
                                </span>
                            )}
                        </Link>
                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;