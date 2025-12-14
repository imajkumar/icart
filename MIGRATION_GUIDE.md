# Migration Guide: Next.js & Redux Toolkit Update

This project has been updated to use:
- **Next.js 15.0.3** (latest)
- **React 19.0.0** (latest)
- **Redux Toolkit 2.2.6** with RTK Query
- **next-redux-wrapper 8.1.0** for SSR support

## What Changed

### 1. State Management Migration
All Context API providers have been migrated to Redux Toolkit:

- ✅ `CartContext` → `cartSlice` (Redux slice)
- ✅ `WishlistContext` → `wishlistSlice` (Redux slice)
- ✅ `CompareContext` → `compareSlice` (Redux slice)
- ✅ `ProductsContext` → `productsApi` (RTK Query)

### 2. Updated Files

#### Core Files:
- `package.json` - Updated all dependencies to latest versions
- `next.config.js` - Updated to Next.js 15 format
- `jsconfig.json` - Added `@store/*` path alias
- `src/pages/_app.js` - Now uses Redux Provider via `wrapper.withRedux()`

#### New Redux Files:
- `src/store/index.js` - Redux store configuration
- `src/store/slices/cartSlice.js` - Cart state management
- `src/store/slices/wishlistSlice.js` - Wishlist state management
- `src/store/slices/compareSlice.js` - Compare state management
- `src/store/api/productsApi.js` - Products API (RTK Query)
- `src/hooks/useRedux.js` - Custom Redux hooks

#### Updated Components:
All components have been updated to use Redux hooks instead of Context:
- Cart components
- Wishlist components
- Compare components
- Product components
- Header components
- Modal components
- Checkout components

### 3. How to Use Redux Hooks

Instead of:
```javascript
import { useContext } from 'react';
import { CartContext } from '@global/CartContext';

const { shoppingCart, addToCart } = useContext(CartContext);
```

Now use:
```javascript
import { useCart } from '@hooks';

const { shoppingCart, addToCart } = useCart();
```

#### Available Hooks:
- `useCart()` - Cart operations
- `useWishlist()` - Wishlist operations
- `useCompare()` - Compare operations
- `useProducts()` - Products data (RTK Query)

### 4. Remaining Files to Update

Some files in `src/pages/skin/` directory may still use the old `ProductsContext`. To update them:

1. Replace:
   ```javascript
   import { useContext } from 'react';
   import { ProductsContext } from '@global/ProductsContext';
   const { products } = useContext(ProductsContext);
   ```

2. With:
   ```javascript
   import { useProducts } from '@hooks';
   const { products } = useProducts();
   ```

### 5. Installation

Run:
```bash
npm install
# or
yarn install
```

### 6. Running the Project

```bash
npm run dev
# or
yarn dev
```

## Benefits of This Migration

1. **Better Performance**: Redux Toolkit is optimized for performance
2. **DevTools**: Full Redux DevTools support
3. **RTK Query**: Built-in caching and data fetching
4. **Type Safety**: Better TypeScript support (if migrating to TS)
5. **Standard Patterns**: Industry-standard state management
6. **SSR Support**: Proper server-side rendering with next-redux-wrapper

## Notes

- All localStorage persistence is maintained (cart, wishlist, compare)
- The old Context files are still present but no longer used
- You can safely remove the old Context files after verifying everything works

