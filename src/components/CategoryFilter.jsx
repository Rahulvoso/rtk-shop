import { useDispatch } from "react-redux";
import { setCategory } from "../features/products/productSlice";

const categories = [
    "all",
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
];

const CategoryFilter = () => {
    const dispatch = useDispatch();

    return (
        <div className="p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => dispatch(setCategory(cat))}
                        className="
                      bg-gray-200
                      hover:bg-gray-300
                      rounded-lg
                      py-2
                      px-3
                      text-sm
                      md:text-base
                      capitalize
                      cursor-pointer
                      "
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default CategoryFilter;