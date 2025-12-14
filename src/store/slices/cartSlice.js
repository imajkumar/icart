import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuid } from 'uuid';
import lscache from 'lscache';
import { PREFIX } from '@utils/constant';

// Load initial state from localStorage
const loadCartFromStorage = () => {
  if (typeof window !== 'undefined') {
    const localState = lscache.get(PREFIX + '-cart');
    return localState ? localState : [];
  }
  return [];
};

const initialState = {
  items: loadCartFromStorage(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const productInCart = state.items.find(
        (item) =>
          item.id === product.id &&
          item.color === product.color &&
          item.size === product.size &&
          item.material === product.material
      );

      if (productInCart) {
        const cartProductIndex = state.items.findIndex(
          (item) =>
            item.id === product.id &&
            item.color === product.color &&
            item.size === product.size &&
            item.material === product.material
        );
        state.items[cartProductIndex].quantity += product.quantity;
      } else {
        product['cartId'] = uuid();
        state.items.unshift(product);
      }

      // Save to localStorage
      if (typeof window !== 'undefined') {
        lscache.set(PREFIX + '-cart', state.items);
      }
    },
    removeProduct: (state, action) => {
      const { cartId } = action.payload;
      state.items = state.items.filter((item) => item.cartId !== cartId);

      // Save to localStorage
      if (typeof window !== 'undefined') {
        lscache.set(PREFIX + '-cart', state.items);
      }
    },
    increment: (state, action) => {
      const { cartId } = action.payload;
      const product = state.items.find((item) => item.cartId === cartId);
      if (product) {
        product.quantity += 1;

        // Save to localStorage
        if (typeof window !== 'undefined') {
          lscache.set(PREFIX + '-cart', state.items);
        }
      }
    },
    decrement: (state, action) => {
      const { cartId } = action.payload;
      const product = state.items.find((item) => item.cartId === cartId);
      if (product && product.quantity > 1) {
        product.quantity -= 1;

        // Save to localStorage
        if (typeof window !== 'undefined') {
          lscache.set(PREFIX + '-cart', state.items);
        }
      }
    },
    clearCart: (state) => {
      state.items = [];

      // Save to localStorage
      if (typeof window !== 'undefined') {
        lscache.set(PREFIX + '-cart', state.items);
      }
    },
  },
});

export const { addToCart, removeProduct, increment, decrement, clearCart } =
  cartSlice.actions;

// Selectors
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) => state.cart.items.length;
export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

export default cartSlice.reducer;

