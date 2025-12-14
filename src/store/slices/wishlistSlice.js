import { createSlice } from '@reduxjs/toolkit';
import lscache from 'lscache';
import { PREFIX } from '@utils/constant';

// Load initial state from localStorage
const loadWishlistFromStorage = () => {
  if (typeof window !== 'undefined') {
    const localState = lscache.get(PREFIX + '-wishlist');
    return localState ? localState : [];
  }
  return [];
};

const initialState = {
  items: loadWishlistFromStorage(),
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload;
      const productInWishlist = state.items.find(
        (item) => item.id === product.id
      );

      if (!productInWishlist) {
        state.items.unshift(product);

        // Save to localStorage
        if (typeof window !== 'undefined') {
          lscache.set(PREFIX + '-wishlist', state.items);
        }
      }
    },
    removeFromWishlist: (state, action) => {
      const { id } = action.payload;
      state.items = state.items.filter((item) => item.id !== id);

      // Save to localStorage
      if (typeof window !== 'undefined') {
        lscache.set(PREFIX + '-wishlist', state.items);
      }
    },
  },
});

export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions;

// Selectors
export const selectWishlistItems = (state) => state.wishlist.items;
export const selectWishlistCount = (state) => state.wishlist.items.length;
export const selectIsInWishlist = (state, productId) =>
  state.wishlist.items.some((item) => item.id === productId);

export default wishlistSlice.reducer;

