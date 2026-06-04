import { useDispatch } from "react-redux";
import { setSearch } from "../features/products/productSlice";

const SearchBar = () => {
    const dispatch = useDispatch();

    return (
        <input
            type="text"
            placeholder="Search products..."
            onChange={(e) => dispatch(setSearch(e.target.value))}
            className="
        w-full
        px-4
        py-2
        rounded-lg
        bg-white
        text-black
        border
        border-gray-300
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500
      "
        />
    );
};

export default SearchBar;