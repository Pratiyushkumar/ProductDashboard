import api from '@/axios/instance';

export const productApi = {
  fetchProducts: async (limit = 10, skip = 0) => {
    const response = await api.get('/products', {
      params: { limit, skip },
    });
    return response.data;
  },

  addProduct: async (newProduct: {
    title: string;
    price: number;
    category: string;
    stock: number;
  }) => {
    const response = await api.post('/products/add', newProduct);
    return response.data;
  },

  editProduct: async (
    id: number,
    updatedProduct: {
      title: string;
      price: number;
      category: string;
      stock: number;
    }
  ) => {
    const response = await api.put(`/products/${id}`, updatedProduct);
    return response.data;
  },

  deleteProduct: async (id: number) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};
