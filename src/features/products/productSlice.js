import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import axios from "axios";

export const fetchProducts = createAsyncThunk(
    "products/fetch",
    async () => {
        const res = await axios.get(
            "https://fakestoreapi.com/products"
        );
        return res.data;
    }
);

// Single Product
export const fetchProductById = createAsyncThunk(
    "products/fetchProductById",
    async (id) => {
        const response = await axios.get(
            `https://fakestoreapi.com/products/${id}`
        );

        return response.data;
    }
);


const productSlice = createSlice({
    name: "products",
    initialState: {
        items: [],
        search: "",
        category: "all",
        loading: false,
        product: null,
    },
    reducers: {
        setSearch: (state, action) => {
            state.search = action.payload;
        },
        setCategory: (state, action) => {
            state.category = action.payload;
        },
        clearProduct: (state) => {
            state.product = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchProducts.rejected, (state) => {
                state.loading = false;
                toast.error("Failed to load products!");
            })

            // Single Product
            .addCase(fetchProductById.pending, (state) => {
                state.loading = true;
            })

            .addCase(fetchProductById.fulfilled, (state, action) => {
                state.loading = false;
                state.product = action.payload;
            })

            .addCase(fetchProductById.rejected, (state) => {
                state.loading = false;
            });

    },
});

export const {
    setSearch,
    setCategory,
    clearProduct,
} = productSlice.actions;

export default productSlice.reducer;