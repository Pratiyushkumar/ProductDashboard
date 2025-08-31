import React, { useState } from 'react';
import { Dialog, DialogOverlay } from '@/Components/ui/dialog';

const Sidebar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const sidebarContent = (
    <nav className='p-4'>
      <ul>
        <li className='mb-2'>
          <a href='#' className='text-gray-700 hover:text-gray-900'>
            Dashboard
          </a>
        </li>
        <li className='mb-2'>
          <a href='#' className='text-gray-700 hover:text-gray-900'>
            Products
          </a>
        </li>
      </ul>
    </nav>
  );
  return (
    <>
      {/* Mobile Hamburger Button */}
      <div className='md:hidden p-4'>
        <button
          onClick={() => setIsOpen(true)}
          className='p-2 focus:outline-none'
          aria-label='Open Sidebar'
        >
          <svg
            className='h-6 w-6'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
            strokeWidth='2'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              d='M4 6h16M4 12h16M4 18h16'
            />
          </svg>
        </button>
      </div>

      <aside className='hidden md:block w-64 bg-white h-screen p-4'>
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar as Modal */}
      {
        isOpen && (<div className='fixed inset-0 z-50 md:hidden'>
          <Dialog
            open={isOpen}
            onOpenChange={(open) => setIsOpen(open)}
          >
            <DialogOverlay className='fixed inset-0 bg-black/50 z-40' />
            <div className='relative bg-white w-64 h-full z-50'>
              <button
                onClick={() => setIsOpen(false)}
                className='absolute top-2 right-2 p-2 focus:outline-none'
                aria-label='Close Sidebar'
              >
                <svg
                  className='h-6 w-6'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                  strokeWidth='2'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    d='M6 18L18 6M6 6l12 12'
                  />
                </svg>
              </button>
              {sidebarContent}
            </div>
            {sidebarContent}
          </Dialog >
        </div>)
      }
    </>
  );
};

export default Sidebar;
