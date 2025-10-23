import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
// --- Load from LocalStorage ---
const loadCartFromLocalStorage = (): CartItem[] => {
    try {
        const data = localStorage.getItem("cartItems");
        return data ? JSON.parse(data) : [];
    } catch (err) {
        console.error("Failed to load cart from localStorage", err);
        return [];
    }
};

// --- Save to LocalStorage ---
const saveCartToLocalStorage = (items: CartItem[]) => {
    try {
        localStorage.setItem("cartItems", JSON.stringify(items));
    } catch (err) {
        console.error("Failed to save cart to localStorage", err);
    }
};

interface CartItem {
    id: number;
    title: string;
    price: number;
    image: string;
    description: string;
    quantity: number;
}

interface CartState {
    items: CartItem[];
    status: "idle" | "loading" | "succeeded" | "failed";
}

const initialState: CartState = {
    items: loadCartFromLocalStorage(),
    status: "idle",
};

export const checkoutCart = createAsyncThunk(
    "cart/checkout",
    async (cartItems: CartItem[]) => {
        const res = await fetch("https://fakestoreapi.com/carts", {
            method: "POST",
            body: JSON.stringify({
                userId: 1,
                date: new Date().toISOString(),
                products: cartItems.map((item) => ({
                    productId: item.id,
                    quantity: item.quantity,
                })),
            }),
            headers: {
                "Content-Type": "application/json",
            },
        });
        return (await res.json()) as { id: number };
    }
);

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.items.find(
                (item) => item.id === action.payload.id
            );
            if (existingItem) {
                existingItem.quantity += action.payload.quantity;
            } else {
                state.items.push(action.payload);
            }
            saveCartToLocalStorage(state.items);
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter(
                (item) => item.id !== action.payload.id
            );
            saveCartToLocalStorage(state.items);
        },
        clearCart: (state) => {
            state.items = [];
            saveCartToLocalStorage([]);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(checkoutCart.pending, (state) => {
                state.status = "loading";
            })
            .addCase(checkoutCart.fulfilled, (state) => {
                state.status = "succeeded";
                state.items = [];
            })
            .addCase(checkoutCart.rejected, (state) => {
                state.status = "failed";
            });
    },
});

export const {addToCart, removeFromCart, clearCart} = cartSlice.actions;

export default cartSlice.reducer;
