import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const Pagination = ({ 
  currentPage, 
  totalPages, 
  pageSize, 
  totalItems,
  onPageChange, 
  onPageSizeChange 
}) => {
  const [jumpToPage, setJumpToPage] = React.useState('');

  const pageSizeOptions = [
    { value: '10', label: '10 per page' },
    { value: '25', label: '25 per page' },
    { value: '50', label: '50 per page' },
    { value: '100', label: '100 per page' }
  ];

  const handleJumpToPage = () => {
    const page = parseInt(jumpToPage);
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
      setJumpToPage('');
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages?.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages?.push(i);
        pages?.push('...');
        pages?.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages?.push(1);
        pages?.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages?.push(i);
      } else {
        pages?.push(1);
        pages?.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages?.push(i);
        pages?.push('...');
        pages?.push(totalPages);
      }
    }
    
    return pages;
  };

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="card p-4 md:p-6">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full lg:w-auto">
          <Select
            options={pageSizeOptions}
            value={pageSize?.toString()}
            onChange={(value) => onPageSizeChange(parseInt(value))}
            className="w-full md:w-40"
          />
          
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
            <span>
              Showing <span className="font-semibold text-foreground">{startItem}</span> to{' '}
              <span className="font-semibold text-foreground">{endItem}</span> of{' '}
              <span className="font-semibold text-foreground">{totalItems}</span> results
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full lg:w-auto justify-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            iconName="ChevronLeft"
            className="w-10 h-10 p-0"
          />

          <div className="hidden md:flex items-center gap-1">
            {getPageNumbers()?.map((page, index) => (
              <React.Fragment key={index}>
                {page === '...' ? (
                  <span className="px-3 py-2 text-muted-foreground">...</span>
                ) : (
                  <button
                    onClick={() => onPageChange(page)}
                    className={`min-w-10 h-10 px-3 rounded-lg font-medium transition-smooth ${
                      currentPage === page
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-muted text-foreground'
                    }`}
                  >
                    {page}
                  </button>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="md:hidden flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">
              Page {currentPage} of {totalPages}
            </span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            iconName="ChevronRight"
            className="w-10 h-10 p-0"
          />
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <span className="text-sm text-muted-foreground whitespace-nowrap">Jump to:</span>
          <input
            type="number"
            min="1"
            max={totalPages}
            value={jumpToPage}
            onChange={(e) => setJumpToPage(e?.target?.value)}
            onKeyPress={(e) => e?.key === 'Enter' && handleJumpToPage()}
            placeholder="Page"
            className="w-20 h-10 px-3 rounded-lg border border-border bg-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <Button
            variant="outline"
            size="sm"
            onClick={handleJumpToPage}
            disabled={!jumpToPage}
          >
            Go
          </Button>
        </div>
      </div>
      <div className="md:hidden mt-4 pt-4 border-t border-border text-center text-sm text-muted-foreground">
        Showing {startItem} to {endItem} of {totalItems} results
      </div>
    </div>
  );
};

export default Pagination;