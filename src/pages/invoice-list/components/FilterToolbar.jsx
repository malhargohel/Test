import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FilterToolbar = ({ 
  filters, 
  onFilterChange, 
  onClearFilters,
  resultCount 
}) => {
  const [showAdvanced, setShowAdvanced] = React.useState(false);

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'Draft', label: 'Draft' },
    { value: 'Pending', label: 'Pending' },
    { value: 'Approved', label: 'Approved' },
    { value: 'Rejected', label: 'Rejected' },
    { value: 'Paid', label: 'Paid' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'Office Supplies', label: 'Office Supplies' },
    { value: 'Travel', label: 'Travel' },
    { value: 'Equipment', label: 'Equipment' },
    { value: 'Services', label: 'Services' },
    { value: 'Utilities', label: 'Utilities' }
  ];

  const hasActiveFilters = filters?.status !== 'all' || 
                          filters?.category !== 'all' || 
                          filters?.dateFrom || 
                          filters?.dateTo || 
                          filters?.minAmount || 
                          filters?.maxAmount ||
                          filters?.vendor;

  return (
    <div className="card p-4 md:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-4">
        <div className="flex-1">
          <Input
            type="search"
            placeholder="Search by invoice number, vendor, or description..."
            value={filters?.searchQuery || ''}
            onChange={(e) => onFilterChange('searchQuery', e?.target?.value)}
            className="w-full"
          />
        </div>
        
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            onClick={() => setShowAdvanced(!showAdvanced)}
            iconName={showAdvanced ? 'ChevronUp' : 'ChevronDown'}
            iconPosition="right"
          >
            Advanced Filters
          </Button>
          
          {hasActiveFilters && (
            <Button
              variant="ghost"
              onClick={onClearFilters}
              iconName="X"
            >
              Clear
            </Button>
          )}
        </div>
      </div>
      {showAdvanced && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 border-t border-border">
          <Select
            label="Status"
            options={statusOptions}
            value={filters?.status || 'all'}
            onChange={(value) => onFilterChange('status', value)}
          />

          <Select
            label="Category"
            options={categoryOptions}
            value={filters?.category || 'all'}
            onChange={(value) => onFilterChange('category', value)}
          />

          <Input
            type="text"
            label="Vendor"
            placeholder="Filter by vendor name"
            value={filters?.vendor || ''}
            onChange={(e) => onFilterChange('vendor', e?.target?.value)}
          />

          <Input
            type="date"
            label="Date From"
            value={filters?.dateFrom || ''}
            onChange={(e) => onFilterChange('dateFrom', e?.target?.value)}
          />

          <Input
            type="date"
            label="Date To"
            value={filters?.dateTo || ''}
            onChange={(e) => onFilterChange('dateTo', e?.target?.value)}
          />

          <div className="flex items-end gap-2">
            <Input
              type="number"
              label="Min Amount ($)"
              placeholder="0.00"
              value={filters?.minAmount || ''}
              onChange={(e) => onFilterChange('minAmount', e?.target?.value)}
              className="flex-1"
            />
            <span className="pb-3 text-muted-foreground">-</span>
            <Input
              type="number"
              label="Max Amount ($)"
              placeholder="10000.00"
              value={filters?.maxAmount || ''}
              onChange={(e) => onFilterChange('maxAmount', e?.target?.value)}
              className="flex-1"
            />
          </div>
        </div>
      )}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="Filter" size={16} />
          <span>
            Showing <span className="font-semibold text-foreground">{resultCount}</span> results
          </span>
        </div>
      </div>
    </div>
  );
};

export default FilterToolbar;