import { configureStore } from '@reduxjs/toolkit';
import { createWrapper } from 'next-redux-wrapper';
import cartSlice from './slices/cartSlice';
import wishlistSlice from './slices/wishlistSlice';
import compareSlice from './slices/compareSlice';
import productsApi from './api/productsApi';

const makeStore = () => {
  return configureStore({
    reducer: {
      cart: cartSlice,
      wishlist: wishlistSlice,
      compare: compareSlice,
      [productsApi.reducerPath]: productsApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(productsApi.middleware),
  });
};

export const wrapper = createWrapper(makeStore, { debug: false });

