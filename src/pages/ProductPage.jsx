import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { fetchProductById, clearProduct } from "../features/products/productSlice";


const ProductPage = () => {
    const { id } = useParams();
    const dispatch = useDispatch();

    const { product, loading } = useSelector(
        (state) => state.products
    );

    useEffect(() => {
        dispatch(fetchProductById(id));

        return () => {
            dispatch(clearProduct());
        };
    }, [dispatch, id]);

    if (loading) {
        return (
            <div className="text-center mt-10">
                Loading Product...
            </div>
        );
    }

    if (!product) {
        return (
            <div className="text-center mt-10">
                Product Not Found
            </div>
        );
    }

    return (
        <div className="p-6 max-w-3xl mx-auto bg-white shadow rounded mt-6 hover:shadow-lg transition-shadow duration-300">

            <img
                src={product.image}
                className="h-60 mx-auto"
            />

            <h1 className="text-xl font-bold mt-4">
                {product.title}
            </h1>

            <p className="mt-2">{product.description}</p>

            <p className="text-green-600 font-bold text-xl mt-2">
                ₹{product.price}
            </p>

            <button
                className="bg-blue-600 text-white px-4 py-2 mt-4 rounded hover:bg-blue-700 cursor-pointer"
                onClick={() =>
                    dispatch(addToCart(product))
                }
            >
                Add to Cart
            </button>

        </div>
    );
};

export default ProductPage;