import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MobileNavigation from '../../components/ui/MobileNavigation';
import ActionToolbar from '../../components/ui/ActionToolbar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import InvoiceTable from './components/InvoiceTable';
import InvoiceCard from './components/InvoiceCard';
import FilterToolbar from './components/FilterToolbar';
import BulkActionsBar from './components/BulkActionsBar';
import ExportDialog from './components/ExportDialog';
import Pagination from './components/Pagination';

const InvoiceList = () => {
  const navigate = useNavigate();
  
  const mockInvoices = [
    {
      id: 1,
      invoiceNumber: "INV-2026-001",
      vendor: "Office Depot Inc.",
      amount: 2450.00,
      status: "Pending",
      submissionDate: "2026-01-02T10:30:00",
      approvalStage: "Manager Review",
      approvalProgress: 33,
      category: "Office Supplies",
      paymentTerms: "Net 30",
      dueDate: "2026-02-01T00:00:00",
      description: "Monthly office supplies and stationery purchase for Q1 2026"
    },
    {
      id: 2,
      invoiceNumber: "INV-2026-002",
      vendor: "Delta Airlines",
      amount: 1850.50,
      status: "Approved",
      submissionDate: "2026-01-01T14:20:00",
      approvalStage: "Finance Approved",
      approvalProgress: 100,
      category: "Travel",
      paymentTerms: "Net 15",
      dueDate: "2026-01-16T00:00:00",
      description: "Business travel expenses for client meeting in New York"
    },
    {
      id: 3,
      invoiceNumber: "INV-2025-998",
      vendor: "Tech Solutions LLC",
      amount: 5200.00,
      status: "Paid",
      submissionDate: "2025-12-28T09:15:00",
      approvalStage: "Payment Complete",
      approvalProgress: 100,
      category: "Equipment",
      paymentTerms: "Net 30",
      dueDate: "2026-01-27T00:00:00",
      description: "New laptop computers and accessories for development team"
    },
    {
      id: 4,
      invoiceNumber: "INV-2026-003",
      vendor: "Cloud Services Pro",
      amount: 890.00,
      status: "Draft",
      submissionDate: "2026-01-03T08:45:00",
      approvalStage: "Not Submitted",
      approvalProgress: 0,
      category: "Services",
      paymentTerms: "Net 30",
      dueDate: "2026-02-02T00:00:00",
      description: "Monthly cloud hosting and storage services subscription"
    },
    {
      id: 5,
      invoiceNumber: "INV-2025-995",
      vendor: "Marketing Agency Plus",
      amount: 3750.00,
      status: "Rejected",
      submissionDate: "2025-12-20T16:30:00",
      approvalStage: "Rejected by Finance",
      approvalProgress: 66,
      category: "Services",
      paymentTerms: "Net 45",
      dueDate: "2026-02-03T00:00:00",
      description: "Q4 2025 marketing campaign and social media management"
    },
    {
      id: 6,
      invoiceNumber: "INV-2026-004",
      vendor: "Utility Power Corp",
      amount: 1250.75,
      status: "Pending",
      submissionDate: "2026-01-02T11:00:00",
      approvalStage: "Department Head Review",
      approvalProgress: 50,
      category: "Utilities",
      paymentTerms: "Net 15",
      dueDate: "2026-01-17T00:00:00",
      description: "December 2025 electricity and water utility bills"
    },
    {
      id: 7,
      invoiceNumber: "INV-2026-005",
      vendor: "Furniture World",
      amount: 4500.00,
      status: "Approved",
      submissionDate: "2025-12-30T13:45:00",
      approvalStage: "Finance Approved",
      approvalProgress: 100,
      category: "Equipment",
      paymentTerms: "Net 30",
      dueDate: "2026-01-29T00:00:00",
      description: "New office furniture for expanded workspace area"
    },
    {
      id: 8,
      invoiceNumber: "INV-2026-006",
      vendor: "Legal Services Group",
      amount: 2800.00,
      status: "Pending",
      submissionDate: "2026-01-03T09:30:00",
      approvalStage: "Manager Review",
      approvalProgress: 33,
      category: "Services",
      paymentTerms: "Net 30",
      dueDate: "2026-02-02T00:00:00",
      description: "Legal consultation and contract review services"
    },
    {
      id: 9,
      invoiceNumber: "INV-2025-990",
      vendor: "Training Institute",
      amount: 1950.00,
      status: "Paid",
      submissionDate: "2025-12-15T10:20:00",
      approvalStage: "Payment Complete",
      approvalProgress: 100,
      category: "Services",
      paymentTerms: "Net 15",
      dueDate: "2025-12-30T00:00:00",
      description: "Employee training and professional development workshop"
    },
    {
      id: 10,
      invoiceNumber: "INV-2026-007",
      vendor: "Catering Express",
      amount: 650.00,
      status: "Draft",
      submissionDate: "2026-01-03T11:15:00",
      approvalStage: "Not Submitted",
      approvalProgress: 0,
      category: "Office Supplies",
      paymentTerms: "Net 15",
      dueDate: "2026-01-18T00:00:00",
      description: "Catering services for quarterly team meeting"
    },
    {
      id: 11,
      invoiceNumber: "INV-2026-008",
      vendor: "Software Licensing Co",
      amount: 3200.00,
      status: "Pending",
      submissionDate: "2026-01-02T15:00:00",
      approvalStage: "Department Head Review",
      approvalProgress: 50,
      category: "Services",
      paymentTerms: "Net 30",
      dueDate: "2026-02-01T00:00:00",
      description: "Annual software licenses renewal for design tools"
    },
    {
      id: 12,
      invoiceNumber: "INV-2025-988",
      vendor: "Maintenance Services",
      amount: 1100.00,
      status: "Approved",
      submissionDate: "2025-12-22T08:30:00",
      approvalStage: "Finance Approved",
      approvalProgress: 100,
      category: "Services",
      paymentTerms: "Net 15",
      dueDate: "2026-01-06T00:00:00",
      description: "Office equipment maintenance and repair services"
    }
  ];

  const [filters, setFilters] = useState({
    searchQuery: '',
    status: 'all',
    category: 'all',
    dateFrom: '',
    dateTo: '',
    minAmount: '',
    maxAmount: '',
    vendor: ''
  });

  const [selectedInvoices, setSelectedInvoices] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'submissionDate', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [viewMode, setViewMode] = useState('table');

  const filteredInvoices = useMemo(() => {
    let filtered = [...mockInvoices];

    if (filters?.searchQuery) {
      const query = filters?.searchQuery?.toLowerCase();
      filtered = filtered?.filter(invoice =>
        invoice?.invoiceNumber?.toLowerCase()?.includes(query) ||
        invoice?.vendor?.toLowerCase()?.includes(query) ||
        invoice?.description?.toLowerCase()?.includes(query)
      );
    }

    if (filters?.status !== 'all') {
      filtered = filtered?.filter(invoice => invoice?.status === filters?.status);
    }

    if (filters?.category !== 'all') {
      filtered = filtered?.filter(invoice => invoice?.category === filters?.category);
    }

    if (filters?.vendor) {
      filtered = filtered?.filter(invoice =>
        invoice?.vendor?.toLowerCase()?.includes(filters?.vendor?.toLowerCase())
      );
    }

    if (filters?.dateFrom) {
      filtered = filtered?.filter(invoice =>
        new Date(invoice.submissionDate) >= new Date(filters.dateFrom)
      );
    }

    if (filters?.dateTo) {
      filtered = filtered?.filter(invoice =>
        new Date(invoice.submissionDate) <= new Date(filters.dateTo)
      );
    }

    if (filters?.minAmount) {
      filtered = filtered?.filter(invoice => invoice?.amount >= parseFloat(filters?.minAmount));
    }

    if (filters?.maxAmount) {
      filtered = filtered?.filter(invoice => invoice?.amount <= parseFloat(filters?.maxAmount));
    }

    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        let aValue = a?.[sortConfig?.key];
        let bValue = b?.[sortConfig?.key];

        if (sortConfig?.key === 'submissionDate') {
          aValue = new Date(aValue);
          bValue = new Date(bValue);
        }

        if (aValue < bValue) return sortConfig?.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig?.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [filters, sortConfig]);

  const paginatedInvoices = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredInvoices?.slice(startIndex, startIndex + pageSize);
  }, [filteredInvoices, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredInvoices?.length / pageSize);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      searchQuery: '',
      status: 'all',
      category: 'all',
      dateFrom: '',
      dateTo: '',
      minAmount: '',
      maxAmount: '',
      vendor: ''
    });
    setCurrentPage(1);
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev?.key === key && prev?.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectInvoice = (id) => {
    setSelectedInvoices(prev =>
      prev?.includes(id) ? prev?.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedInvoices?.length === paginatedInvoices?.length) {
      setSelectedInvoices([]);
    } else {
      setSelectedInvoices(paginatedInvoices?.map(inv => inv?.id));
    }
  };

  const handleBulkApprove = () => {
    console.log('Approving invoices:', selectedInvoices);
    setSelectedInvoices([]);
  };

  const handleBulkReject = () => {
    console.log('Rejecting invoices:', selectedInvoices);
    setSelectedInvoices([]);
  };

  const handleBulkExport = () => {
    setShowExportDialog(true);
  };

  const handleBulkDelete = () => {
    console.log('Deleting invoices:', selectedInvoices);
    setSelectedInvoices([]);
  };

  const handleExport = (format, fields) => {
    console.log('Exporting as:', format, 'Fields:', fields);
  };

  const handleViewDetails = (id) => {
    navigate('/invoice-details', { state: { invoiceId: id } });
  };

  const handleEdit = (id) => {
    navigate('/create-invoice', { state: { invoiceId: id, mode: 'edit' } });
  };

  const handleDuplicate = (id) => {
    navigate('/create-invoice', { state: { invoiceId: id, mode: 'duplicate' } });
  };

  const handleStatusChange = (id, newStatus) => {
    console.log('Changing status for invoice:', id, 'to:', newStatus);
  };

  const toolbarActions = [
    {
      label: 'Create Invoice',
      icon: 'Plus',
      variant: 'default',
      onClick: () => navigate('/create-invoice')
    },
    {
      label: 'Export',
      icon: 'Download',
      variant: 'outline',
      onClick: () => setShowExportDialog(true)
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-6">
      <Header />
      <main className="pt-16">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <Breadcrumb />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 md:mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                Invoice Management
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Manage and track all your expense invoices in one place
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 bg-muted rounded-lg p-1">
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-2 rounded-lg transition-smooth ${
                    viewMode === 'table' ? 'bg-card shadow-sm' : 'hover:bg-card/50'
                  }`}
                  aria-label="Table view"
                >
                  <Icon name="Table" size={18} />
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-smooth ${
                    viewMode === 'grid' ? 'bg-card shadow-sm' : 'hover:bg-card/50'
                  }`}
                  aria-label="Grid view"
                >
                  <Icon name="LayoutGrid" size={18} />
                </button>
              </div>
              
              <ActionToolbar actions={toolbarActions} />
            </div>
          </div>

          <div className="space-y-4 md:space-y-6">
            <FilterToolbar
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              resultCount={filteredInvoices?.length}
            />

            {viewMode === 'table' ? (
              <div className="card overflow-hidden">
                <InvoiceTable
                  invoices={paginatedInvoices}
                  selectedInvoices={selectedInvoices}
                  onSelectInvoice={handleSelectInvoice}
                  onSelectAll={handleSelectAll}
                  onSort={handleSort}
                  sortConfig={sortConfig}
                  onViewDetails={handleViewDetails}
                  onEdit={handleEdit}
                  onDuplicate={handleDuplicate}
                  onStatusChange={handleStatusChange}
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {paginatedInvoices?.map(invoice => (
                  <InvoiceCard
                    key={invoice?.id}
                    invoice={invoice}
                    isSelected={selectedInvoices?.includes(invoice?.id)}
                    onSelect={handleSelectInvoice}
                    onViewDetails={handleViewDetails}
                    onEdit={handleEdit}
                    onDuplicate={handleDuplicate}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}

            {filteredInvoices?.length === 0 && (
              <div className="card p-12 text-center">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="FileX" size={32} className="text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No invoices found</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Try adjusting your filters or create a new invoice
                </p>
                <Button onClick={() => navigate('/create-invoice')} iconName="Plus">
                  Create Invoice
                </Button>
              </div>
            )}

            {filteredInvoices?.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                pageSize={pageSize}
                totalItems={filteredInvoices?.length}
                onPageChange={setCurrentPage}
                onPageSizeChange={(size) => {
                  setPageSize(size);
                  setCurrentPage(1);
                }}
              />
            )}
          </div>
        </div>
      </main>
      <MobileNavigation />
      <BulkActionsBar
        selectedCount={selectedInvoices?.length}
        onApprove={handleBulkApprove}
        onReject={handleBulkReject}
        onExport={handleBulkExport}
        onDelete={handleBulkDelete}
        onClearSelection={() => setSelectedInvoices([])}
      />
      <ExportDialog
        isOpen={showExportDialog}
        onClose={() => setShowExportDialog(false)}
        onExport={handleExport}
      />
    </div>
  );
};

export default InvoiceList;