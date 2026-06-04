import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";
import ProductCard from "./ProductCard";

const ProductList = () => {
    const dispatch = useDispatch();

    const { items, loading, search, category } = useSelector(
        (state) => state.products
    );

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    const filteredProducts = items.filter((product) => {
        const matchesSearch = product.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            category === "all" ||
            product.category === category;

        return matchesSearch && matchesCategory;
    });

    if (loading) {
        return (
            <div className="text-center mt-10">
                Loading Products...
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-4">
            {filteredProducts.length === 0 ? (
                <div className="text-center text-gray-500 mt-10">
                    No products found
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductList;