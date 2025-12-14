import { createSlice } from '@reduxjs/toolkit';
import lscache from 'lscache';
import { PREFIX } from '@utils/constant';

// Load initial state from localStorage
const loadCompareFromStorage = () => {
  if (typeof window !== 'undefined') {
    const localState = lscache.get(PREFIX + '-compare');
    return localState ? localState : [];
  }
  return [];
};

const initialState = {
  items: loadCompareFromStorage(),
};

const compareSlice = createSlice({
  name: 'compare',
  initialState,
  reducers: {
    addToCompare: (state, action) => {
      const product = action.payload;
      const productInCompareList = state.items.find(
        (item) => item.id === product.id
      );

      if (!productInCompareList) {
        state.items.unshift(product);

        // Save to localStorage
        if (typeof window !== 'undefined') {
          lscache.set(PREFIX + '-compare', state.items);
        }
      }
    },
    removeFromCompare: (state, action) => {
      const { id } = action.payload;
      state.items = state.items.filter((item) => item.id !== id);

      // Save to localStorage
      if (typeof window !== 'undefined') {
        lscache.set(PREFIX + '-compare', state.items);
      }
    },
  },
});

export const { addToCompare, removeFromCompare } = compareSlice.actions;

// Selectors
export const selectCompareItems = (state) => state.compare.items;
export const selectCompareCount = (state) => state.compare.items.length;
export const selectIsInCompare = (state, productId) =>
  state.compare.items.some((item) => item.id === productId);

export default compareSlice.reducer;

