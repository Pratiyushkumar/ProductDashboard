import React from 'react';
import Sidebar from '@/Components/SideBar';
import Header from '@/Components/Header';
import ProductTable from '@/Components/ProductTable';

const DashBoard: React.FC = () => {
  return (
    <div className='min-h-screen flex'>
      <Sidebar />
      <div className='flex-1 flex flex-col'>
        <Header />
        <main className='p-6'>
          <ProductTable />
        </main>
      </div>
    </div>
  );
};

export default DashBoard;
