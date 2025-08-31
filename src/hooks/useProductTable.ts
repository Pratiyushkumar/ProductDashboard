import { useState } from 'react';
import { deleteProduct, useProducts } from '@/react-query/product';

export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  stock: number;
};

export const useProductTable = (limit: number = 10) => {
  const [page, setPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  const { data, isLoading, isError, error, isFetching } = useProducts(
    page,
    limit
  );
  const deleteProductMutation = deleteProduct();

  const products: Product[] = data?.products ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  const handlePrevious = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddProduct = () => {
    setEditProduct(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditProduct(product);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProductMutation.mutate(id, {
        onError: (error) => {
          console.error('Failed to delete product:', error);
        },
      });
    }
  };

  return {
    page,
    searchQuery,
    setSearchQuery,
    isDialogOpen,
    setIsDialogOpen,
    editProduct,
    isLoading,
    isError,
    error,
    isFetching,
    filteredProducts,
    total,
    totalPages,
    handlePrevious,
    handleNext,
    handleAddProduct,
    handleEdit,
    handleDelete,
    isDeleting: deleteProductMutation.isPending,
  };
};
