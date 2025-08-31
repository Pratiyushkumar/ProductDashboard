import { useState, useEffect } from 'react';
import { addProduct, editProduct } from '@/react-query/product';

interface BaseProductData {
  title: string;
  price: number;
  category: string;
  stock: number;
}

interface NewProductData extends BaseProductData {}

interface EditProductData extends BaseProductData {
  id: number;
}

type ProductsData = NewProductData & { id?: number };

export const useProductDialog = (
  onClose: () => void,
  initialData?: ProductsData | null
) => {
  const [productData, setProductData] = useState<ProductsData>(
    initialData || {
      title: '',
      price: 0,
      category: '',
      stock: 0,
    }
  );

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialData) {
      setProductData(initialData);
    }
  }, [initialData]);

  const addProductMutation = addProduct();
  const editProductMutation = editProduct();

  const handleDataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProductData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (initialData) {
      if (!initialData.id) {
        setErrorMessage('Product ID is required for editing');
        return;
      }

      const editedProduct: EditProductData = {
        ...productData,
        id: initialData.id,
      };

      editProductMutation.mutate(editedProduct, {
        onSuccess: () => {
          onClose();
        },
        onError: (error: any) => {
          setErrorMessage('Failed to edit product. Please try again.');
          console.error('Error:', error);
        },
      });
    } else {
      const newProduct: NewProductData = {
        title: productData.title,
        price: productData.price,
        category: productData.category,
        stock: productData.stock,
      };

      addProductMutation.mutate(newProduct, {
        onSuccess: () => {
          onClose();
        },
        onError: (error: any) => {
          setErrorMessage('Failed to add product. Please try again.');
          console.error('Error:', error);
        },
      });
    }
  };

  return {
    productData,
    errorMessage,
    handleDataChange,
    handleSubmit,
    isLoading: addProductMutation.isPending || editProductMutation.isPending,
  };
};
