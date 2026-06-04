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

const productSlice = createSlice({
    name: "products",
    initialState: {
        items: [],
        search: "",
        category: "all",
        loading: false,
    },
    reducers: {
        setSearch: (state, action) => {
            state.search = action.payload;
        },
        setCategory: (state, action) => {
            state.category = action.payload;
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
            });
    },
});

export const { setSearch, setCategory } =
    productSlice.actions;

export default productSlice.reducer;