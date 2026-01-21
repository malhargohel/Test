import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const InvoiceTable = ({ 
  invoices, 
  selectedInvoices, 
  onSelectInvoice, 
  onSelectAll, 
  onSort, 
  sortConfig,
  onViewDetails,
  onEdit,
  onDuplicate,
  onStatusChange 
}) => {
  const [openDropdown, setOpenDropdown] = React.useState(null);

  const columns = [
    { key: 'invoiceNumber', label: 'Invoice #', sortable: true },
    { key: 'vendor', label: 'Vendor', sortable: true },
    { key: 'amount', label: 'Amount', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'submissionDate', label: 'Submitted', sortable: true },
    { key: 'approvalStage', label: 'Approval Stage', sortable: false },
    { key: 'actions', label: 'Actions', sortable: false }
  ];

  const getStatusColor = (status) => {
    const colors = {
      'Draft': 'bg-muted text-muted-foreground',
      'Pending': 'bg-warning/10 text-warning',
      'Approved': 'bg-success/10 text-success',
      'Rejected': 'bg-error/10 text-error',
      'Paid': 'bg-primary/10 text-primary'
    };
    return colors?.[status] || 'bg-muted text-muted-foreground';
  };

  const handleSort = (key) => {
    if (columns?.find(col => col?.key === key)?.sortable) {
      onSort(key);
    }
  };

  const getSortIcon = (key) => {
    if (!sortConfig || sortConfig?.key !== key) return 'ChevronsUpDown';
    return sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown';
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-muted/50 border-b border-border">
          <tr>
            <th className="w-12 px-4 py-3">
              <input
                type="checkbox"
                checked={selectedInvoices?.length === invoices?.length && invoices?.length > 0}
                onChange={onSelectAll}
                className="w-4 h-4 rounded border-border"
                aria-label="Select all invoices"
              />
            </th>
            {columns?.map((column) => (
              <th
                key={column?.key}
                className={`px-4 py-3 text-left text-sm font-semibold text-foreground ${
                  column?.sortable ? 'cursor-pointer hover:bg-muted transition-smooth' : ''
                }`}
                onClick={() => column?.sortable && handleSort(column?.key)}
              >
                <div className="flex items-center gap-2">
                  <span>{column?.label}</span>
                  {column?.sortable && (
                    <Icon 
                      name={getSortIcon(column?.key)} 
                      size={16} 
                      className="text-muted-foreground"
                    />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {invoices?.map((invoice) => (
            <tr 
              key={invoice?.id} 
              className="table-row"
            >
              <td className="px-4 py-3">
                <input
                  type="checkbox"
                  checked={selectedInvoices?.includes(invoice?.id)}
                  onChange={() => onSelectInvoice(invoice?.id)}
                  className="w-4 h-4 rounded border-border"
                  aria-label={`Select invoice ${invoice?.invoiceNumber}`}
                />
              </td>
              <td className="px-4 py-3">
                <button
                  onClick={() => onViewDetails(invoice?.id)}
                  className="font-medium text-primary hover:underline data-text"
                >
                  {invoice?.invoiceNumber}
                </button>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon name="Building2" size={16} className="text-muted-foreground" />
                  </div>
                  <span className="text-sm text-foreground">{invoice?.vendor}</span>
                </div>
              </td>
              <td className="px-4 py-3">
                <span className="font-semibold text-foreground data-text">
                  ${invoice?.amount?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </td>
              <td className="px-4 py-3">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice?.status)}`}>
                  {invoice?.status}
                </span>
              </td>
              <td className="px-4 py-3">
                <span className="text-sm text-muted-foreground">
                  {new Date(invoice.submissionDate)?.toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-primary transition-all duration-300"
                      style={{ width: `${invoice?.approvalProgress}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {invoice?.approvalStage}
                  </span>
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="relative">
                  <button
                    onClick={() => setOpenDropdown(openDropdown === invoice?.id ? null : invoice?.id)}
                    className="p-2 hover:bg-muted rounded-lg transition-smooth"
                    aria-label="Invoice actions"
                  >
                    <Icon name="MoreVertical" size={18} />
                  </button>
                  {openDropdown === invoice?.id && (
                    <>
                      <div 
                        className="fixed inset-0 z-1000" 
                        onClick={() => setOpenDropdown(null)}
                      />
                      <div className="absolute right-0 top-full mt-1 w-48 dropdown z-1010">
                        <div className="p-2">
                          <button
                            onClick={() => {
                              onViewDetails(invoice?.id);
                              setOpenDropdown(null);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-smooth text-left"
                          >
                            <Icon name="Eye" size={16} />
                            <span className="text-sm">View Details</span>
                          </button>
                          <button
                            onClick={() => {
                              onEdit(invoice?.id);
                              setOpenDropdown(null);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-smooth text-left"
                          >
                            <Icon name="Edit" size={16} />
                            <span className="text-sm">Edit</span>
                          </button>
                          <button
                            onClick={() => {
                              onDuplicate(invoice?.id);
                              setOpenDropdown(null);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-smooth text-left"
                          >
                            <Icon name="Copy" size={16} />
                            <span className="text-sm">Duplicate</span>
                          </button>
                          {invoice?.status === 'Pending' && (
                            <>
                              <div className="h-px bg-border my-2" />
                              <button
                                onClick={() => {
                                  onStatusChange(invoice?.id, 'Approved');
                                  setOpenDropdown(null);
                                }}
                                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-smooth text-left text-success"
                              >
                                <Icon name="CheckCircle" size={16} />
                                <span className="text-sm">Approve</span>
                              </button>
                              <button
                                onClick={() => {
                                  onStatusChange(invoice?.id, 'Rejected');
                                  setOpenDropdown(null);
                                }}
                                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-smooth text-left text-error"
                              >
                                <Icon name="XCircle" size={16} />
                                <span className="text-sm">Reject</span>
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InvoiceTable;