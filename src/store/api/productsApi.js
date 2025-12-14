import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import products from '@data/products';

// Since products are static data, we'll create a simple API
// In a real app, this would fetch from an actual API endpoint
const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  endpoints: (builder) => ({
    getProducts: builder.query({
      queryFn: () => {
        // Return static products data
        // In production, this would be: query: () => '/api/products'
        return { data: products };
      },
    }),
  }),
});

export const { useGetProductsQuery } = productsApi;
export default productsApi;

