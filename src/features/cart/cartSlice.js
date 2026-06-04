import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

// Load cart from localStorage
const loadCart = () => {
    try {
        const cartData = localStorage.getItem("cart");

        return cartData ? JSON.parse(cartData) : [];
    } catch (error) {
        console.error("Error loading cart:", error);
        return [];
    }
};

// Save cart to localStorage
const saveCart = (cartItems) => {
    try {
        localStorage.setItem("cart", JSON.stringify(cartItems));
        // toast.success("Cart updated!");
    } catch (error) {
        console.error("Error saving cart:", error);
        toast.error("Error updating cart!");
    }
};

const initialState = {
    items: loadCart(),
};

const cartSlice = createSlice({
    name: "cart",
    initialState,

    reducers: {
        // Add Product
        addToCart: (state, action) => {
            const existingItem = state.items.find(
                (item) => item.id === action.payload.id
            );

            if (existingItem) {
                existingItem.quantity += 1;
                toast.success("Item quantity updated!");
            } else {
                state.items.push({
                    ...action.payload,
                    quantity: 1,
                });
                toast.success("Item added to cart!");
            }

            saveCart(state.items);
        },

        // Remove Product Completely
        removeFromCart: (state, action) => {
            state.items = state.items.filter(
                (item) => item.id !== action.payload
            );
            toast.success("Item removed from cart!");
            saveCart(state.items);
        },

        // Increase Quantity
        increaseQuantity: (state, action) => {
            const item = state.items.find(
                (item) => item.id === action.payload
            );

            if (item) {
                item.quantity += 1;
                toast.success("Item quantity updated!");
            }

            saveCart(state.items);
        },

        // Decrease Quantity
        decreaseQuantity: (state, action) => {
            const item = state.items.find(
                (item) => item.id === action.payload
            );

            if (item) {
                if (item.quantity > 1) {
                    item.quantity -= 1;
                    toast.success("Item quantity updated!");
                } else {
                    state.items = state.items.filter(
                        (product) => product.id !== action.payload
                    );
                    toast.success("Item removed from cart!");
                }
            }

            saveCart(state.items);
        },

        // Clear Entire Cart
        clearCart: (state) => {
            state.items = [];
            toast.success("Cart cleared!");
            saveCart([]);
        },
    },
});

export const {
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

/* ==========================
   SELECTORS
========================== */

export const selectCartItems = (state) =>
    state.cart.items;

export const selectCartCount = (state) =>
    state.cart.items.reduce(
        (total, item) => total + item.quantity,
        0
    );

export const selectCartTotal = (state) =>
    state.cart.items.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );