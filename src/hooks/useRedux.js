import { useSelector, useDispatch } from 'react-redux';
import {
  addToCart as addToCartAction,
  removeProduct as removeProductAction,
  increment as incrementAction,
  decrement as decrementAction,
  clearCart as clearCartAction,
  selectCartItems,
} from '@store/slices/cartSlice';
import {
  addToWishlist as addToWishlistAction,
  removeFromWishlist as removeFromWishlistAction,
  selectWishlistItems,
  selectIsInWishlist,
} from '@store/slices/wishlistSlice';
import {
  addToCompare as addToCompareAction,
  removeFromCompare as removeFromCompareAction,
  selectCompareItems,
} from '@store/slices/compareSlice';
import { useGetProductsQuery } from '@store/api/productsApi';

// Cart hooks
export const useCart = () => {
  const dispatch = useDispatch();
  const shoppingCart = useSelector(selectCartItems);

  return {
    shoppingCart,
    addToCart: (payload) => dispatch(addToCartAction(payload)),
    removeProduct: (payload) => dispatch(removeProductAction(payload)),
    increment: (payload) => dispatch(incrementAction(payload)),
    decrement: (payload) => dispatch(decrementAction(payload)),
    clearCart: () => dispatch(clearCartAction()),
  };
};

// Wishlist hooks
export const useWishlist = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector(selectWishlistItems);

  return {
    wishlist,
    addToWishlist: (payload) => dispatch(addToWishlistAction(payload)),
    removeFromWishlist: (payload) => dispatch(removeFromWishlistAction(payload)),
    isInWishlist: (productId) => useSelector((state) => selectIsInWishlist(state, productId)),
  };
};

// Compare hooks
export const useCompare = () => {
  const dispatch = useDispatch();
  const compareList = useSelector(selectCompareItems);

  return {
    compareList,
    addToCompare: (payload) => dispatch(addToCompareAction(payload)),
    removeFromCompare: (payload) => dispatch(removeFromCompareAction(payload)),
  };
};

// Products hook (using RTK Query)
export const useProducts = () => {
  const { data, isLoading, error } = useGetProductsQuery();
  
  return {
    products: data || [],
    isLoading,
    error,
  };
};

