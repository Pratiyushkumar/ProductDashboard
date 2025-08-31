import React from 'react';
import ProductDialog from '../DialogForm';
import { useProductTable } from '@/hooks/useProductTable';

const ProductTable: React.FC = () => {
    const {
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
        isDeleting
    } = useProductTable();

    return (
        <div>
            <div className='flex justify-between items-center mb-4'>
                <h2 className='text-xl font-semibold mb-4'>Products</h2>
                <button
                    onClick={handleAddProduct}
                    className='px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600'
                >
                    Add Product
                </button>
            </div>
            <div className='mb-4'>
                <input
                    type='text'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className='w-full px-4 py-2 border rounded'
                    placeholder='Search products by name...'
                />
            </div>
            <div className='overflow-auto border rounded'>
                <table className='min-w-full divide-y'>
                    <thead className='bg-gray-50'>
                        <tr>
                            <th className='px-4 py-2 text-left text-sm font-medium'>Title</th>
                            <th className='px-4 py-2 text-left text-sm font-medium'>Price</th>
                            <th className='px-4 py-2 text-left text-sm font-medium'>
                                Category
                            </th>
                            <th className='px-4 py-2 text-right text-sm font-medium'>
                                Stock
                            </th>
                        </tr>
                    </thead>
                    <tbody className='bg-white divide-y'>
                        {isLoading || isFetching ? (
                            <tr>
                                <td
                                    colSpan={4}
                                    className='px-4 py-6 text-center text-sm text-gray-500'
                                >
                                    Loading...
                                </td>
                            </tr>
                        ) : isError ? (
                            <tr>
                                <td
                                    colSpan={4}
                                    className='px-4 py-6 text-center text-sm text-red-500'
                                >
                                    {error?.message ?? 'Error loading products.'}
                                </td>
                            </tr>
                        ) : filteredProducts.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={4}
                                    className='px-4 py-6 text-center text-sm text-gray-500'
                                >
                                    No products found.
                                </td>
                            </tr>
                        ) : (
                            filteredProducts.map((product) => (
                                <tr key={product.id}>
                                    <td className='px-4 py-2 text-sm'>{product.title}</td>
                                    <td className='px-4 py-2 text-sm'>
                                        ${product.price.toFixed(2)}
                                    </td>
                                    <td className='px-4 py-2 text-sm'>{product.category}</td>
                                    <td className='px-4 py-2 text-sm text-right'>
                                        {product.stock}
                                    </td>
                                    <td className='px-4 py-2 text-sm text-right'>
                                        <div className='flex justify-end gap-2'>
                                            <button
                                                onClick={() => handleEdit(product)}
                                                className='px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600'
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className='px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600'
                                                disabled={isDeleting}
                                            >
                                                {isDeleting ? 'Deleting...' : 'Delete'}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className='flex items-center justify-evenly gap-2 mt-4'>
                <div className='text-sm text-gray-600'>
                    Page {page} of {totalPages} — {total} total
                </div>
                <div className='flex gap-3'>
                    <button
                        onClick={handlePrevious}
                        disabled={page <= 1 || isLoading}
                        className='px-3 py-1 bg-gray-200 rounded disabled:opacity-50 cursor-pointer'
                    >
                        Previous
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={page >= totalPages || isLoading}
                        className='px-3 py-1 bg-gray-200 rounded disabled:opacity-50 cursor-pointer'
                    >
                        Next
                    </button>
                </div>
            </div>

            {isDialogOpen && (
                <ProductDialog
                    isOpen={isDialogOpen}
                    onClose={() => setIsDialogOpen(false)}
                    initialData={editProduct}
                />
            )}
        </div>
    );
};

export default ProductTable;
