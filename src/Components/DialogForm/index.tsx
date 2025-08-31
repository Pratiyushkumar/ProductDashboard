import React from 'react';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '../ui/dialog';
import { useProductDialog } from '@/hooks/useProductDialog';

interface BaseProductData {
    title: string;
    price: number;
    category: string;
    stock: number;
}

interface NewProductData extends BaseProductData { }

type ProductsData = NewProductData & { id?: number };

const ProductDialog: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    initialData?: ProductsData | null;
}> = ({ isOpen, onClose, initialData }) => {
    const {
        productData,
        errorMessage,
        handleDataChange,
        handleSubmit,
        isLoading
    } = useProductDialog(onClose, initialData);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{initialData ? "Edit Product" : "Add New Product"}</DialogTitle>
                    <DialogClose />
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className='space-y-4'>
                        <div>
                            <label className='block text-sm font-medium' htmlFor='title'>
                                Title
                            </label>
                            <input
                                type='text'
                                className='w-full px-3 py-2 border rounded'
                                name='title'
                                id='title'
                                required
                                onChange={handleDataChange}
                                value={productData.title}
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium' htmlFor='price'>
                                Price
                            </label>
                            <input
                                type='text'
                                className='w-full px-3 py-2 border rounded'
                                name='price'
                                id='price'
                                onChange={handleDataChange}
                                value={productData.price}
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium' htmlFor='category'>
                                Category
                            </label>
                            <input
                                type='text'
                                id='category'
                                name='category'
                                className='w-full px-3 py-2 border rounded'
                                required
                                onChange={handleDataChange}
                                value={productData.category}
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium' htmlFor='stock'>
                                Stock
                            </label>
                            <input
                                type='number'
                                name='stock'
                                id='stock'
                                className='w-full px-3 py-2 border rounded'
                                required
                                onChange={handleDataChange}
                                value={productData.stock}
                            />
                        </div>
                    </div>
                    {errorMessage && (
                        <div className='text-red-500 text-sm mt-2'>{errorMessage}</div>
                    )}
                    <DialogFooter>
                        <button
                            type='submit'
                            className='px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 mt-2'
                        >
                            {isLoading
                                ? 'Saving...'
                                : initialData
                                    ? 'Save Changes'
                                    : 'Add Product'}
                        </button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default ProductDialog;
