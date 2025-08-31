import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { productApi } from '@/axios/product-api';

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  stock: number;
};

type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export const useProducts = (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  return useQuery<ProductsResponse, Error>({
    queryKey: ['products', { page, limit }],
    queryFn: () => productApi.fetchProducts(limit, skip),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 5,
  });
};

export const addProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (newProduct: {
      title: string;
      price: number;
      category: string;
      stock: number;
    }) => {
      return await productApi.addProduct(newProduct);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
    onError: (error: any) => {
      console.error('Error adding product:', error);
    },
  });
};

export const editProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (updatedProduct: {
      id: number;
      title: string;
      price: number;
      category: string;
      stock: number;
    }) => {
      const { id, ...data } = updatedProduct;
      return await productApi.editProduct(id, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
    onError: (error: any) => {
      console.error('Error editing product:', error);
    },
  });
};

export const deleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      return await productApi.deleteProduct(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
    onError: (error: any) => {
      console.error('Error deleting product:', error);
    },
  });
};
