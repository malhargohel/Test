import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MobileNavigation from '../../components/ui/MobileNavigation';
import ActionToolbar from '../../components/ui/ActionToolbar';
import InvoiceHeader from './components/InvoiceHeader';
import VendorInformation from './components/VendorInformation';
import LineItemsTable from './components/LineItemsTable';
import AttachmentsSection from './components/AttachmentsSection';
import ApprovalTimeline from './components/ApprovalTimeline';
import ApprovalDialog from './components/ApprovalDialog';


const InvoiceDetails = () => {
  const navigate = useNavigate();
  const [dialogState, setDialogState] = useState({ isOpen: false, action: null });

  const mockInvoice = {
    invoiceNumber: "INV-2026-00142",
    status: "Pending",
    priority: "High",
    category: "Office Supplies",
    invoiceDate: "2026-01-02T00:00:00",
    dueDate: "2026-01-17T00:00:00",
    paymentTerms: "Net 15",
    currency: "USD",
    subtotal: 4850.00,
    taxRate: 8.5,
    taxAmount: 412.25,
    totalAmount: 5262.25
  };

  const mockVendor = {
    name: "Office Depot Business Solutions",
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_18a709463-1767065069898.png",
    logoAlt: "Office Depot logo featuring orange and red geometric design on white background with modern corporate branding",
    contactPerson: "Sarah Mitchell",
    email: "sarah.mitchell@officedepot.com",
    phone: "+1 (555) 234-5678",
    taxId: "98-7654321",
    address: "2500 Business Park Drive, Suite 300, Austin, TX 78759"
  };

  const mockLineItems = [
  {
    id: 1,
    description: "Premium Office Chairs - Ergonomic Design",
    notes: "Model: ErgoMax Pro 3000 with lumbar support and adjustable armrests",
    category: "Furniture",
    quantity: 12,
    unit: "units",
    unitPrice: 285.00,
    taxRate: 8.5
  },
  {
    id: 2,
    description: "Standing Desk Converters",
    notes: "Height-adjustable desk risers with dual monitor support",
    category: "Furniture",
    quantity: 8,
    unit: "units",
    unitPrice: 195.00,
    taxRate: 8.5
  },
  {
    id: 3,
    description: "Wireless Keyboard and Mouse Combo",
    notes: "Logitech MX Keys with MX Master 3 mouse bundle",
    category: "Electronics",
    quantity: 15,
    unit: "sets",
    unitPrice: 149.00,
    taxRate: 8.5
  },
  {
    id: 4,
    description: "LED Desk Lamps",
    notes: "Adjustable brightness with USB charging port",
    category: "Accessories",
    quantity: 10,
    unit: "units",
    unitPrice: 45.00,
    taxRate: 8.5
  }];


  const mockAttachments = [
  {
    id: 1,
    name: "purchase_order_142.pdf",
    type: "pdf",
    size: 245678,
    url: "https://example.com/po.pdf"
  },
  {
    id: 2,
    name: "receipt_office_chairs.jpg",
    type: "image",
    size: 1234567,
    url: "https://img.rocket.new/generatedImages/rocket_gen_img_16a6d384e-1764640136300.png",
    alt: "Receipt document showing itemized list of office chairs purchase with prices, quantities, and vendor information on white paper"
  },
  {
    id: 3,
    name: "receipt_standing_desks.jpg",
    type: "image",
    size: 987654,
    url: "https://images.unsplash.com/photo-1507362569319-ce3cce2b6e32",
    alt: "Invoice receipt displaying standing desk converter purchase details with line items, tax calculations, and total amount on branded letterhead"
  },
  {
    id: 4,
    name: "delivery_confirmation.jpg",
    type: "image",
    size: 876543,
    url: "https://img.rocket.new/generatedImages/rocket_gen_img_1878a80bb-1765961438051.png",
    alt: "Delivery confirmation document with signature, timestamp, and package tracking information on official shipping company form"
  },
  {
    id: 5,
    name: "vendor_quote.pdf",
    type: "pdf",
    size: 156789,
    url: "https://example.com/quote.pdf"
  }];


  const mockTimeline = [
  {
    id: 1,
    status: "Submitted",
    action: "Invoice submitted for approval",
    userName: "John Anderson",
    userRole: "Procurement Specialist",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1cd76b3a7-1763291706254.png",
    userAvatarAlt: "Professional headshot of middle-aged Caucasian man with short brown hair wearing navy blue business suit and striped tie",
    timestamp: "2026-01-02T09:15:00",
    comment: "Submitted invoice for office furniture and equipment purchase as per approved budget allocation for Q1 2026."
  },
  {
    id: 2,
    status: "Under Review",
    action: "Invoice assigned for review",
    userName: "Emily Rodriguez",
    userRole: "Finance Manager",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_14d9d1e3f-1763293907442.png",
    userAvatarAlt: "Professional portrait of Hispanic woman with long dark hair in elegant black blazer with warm smile",
    timestamp: "2026-01-02T10:30:00",
    comment: "Reviewing invoice details and verifying against purchase order PO-2026-0089. All line items match approved requisition."
  },
  {
    id: 3,
    status: "Comment",
    action: "Requested additional documentation",
    userName: "Emily Rodriguez",
    userRole: "Finance Manager",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_14d9d1e3f-1763293907442.png",
    userAvatarAlt: "Professional portrait of Hispanic woman with long dark hair in elegant black blazer with warm smile",
    timestamp: "2026-01-02T14:45:00",
    comment: "Please provide delivery confirmation and installation certificates for the ergonomic chairs to complete the approval process.",
    attachments: ["delivery_requirements.pdf"]
  },
  {
    id: 4,
    status: "Comment",
    action: "Additional documents uploaded",
    userName: "John Anderson",
    userRole: "Procurement Specialist",
    userAvatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1cd76b3a7-1763291706254.png",
    userAvatarAlt: "Professional headshot of middle-aged Caucasian man with short brown hair wearing navy blue business suit and striped tie",
    timestamp: "2026-01-03T09:00:00",
    comment: "Uploaded delivery confirmation and installation certificates as requested. All items have been received and installed successfully.",
    attachments: ["delivery_confirmation.jpg", "installation_cert.pdf"]
  }];


  const handleApprove = (comment) => {
    console.log('Approving invoice with comment:', comment);
    navigate('/invoice-list');
  };

  const handleReject = (comment) => {
    console.log('Rejecting invoice with comment:', comment);
    navigate('/invoice-list');
  };

  const handleEdit = () => {
    navigate('/create-invoice');
  };

  const handleDuplicate = () => {
    navigate('/create-invoice');
  };

  const handleExport = () => {
    console.log('Exporting invoice to PDF');
  };

  const actions = [
  {
    label: 'Edit',
    icon: 'Edit',
    variant: 'outline',
    onClick: handleEdit
  },
  {
    label: 'Duplicate',
    icon: 'Copy',
    variant: 'outline',
    onClick: handleDuplicate
  },
  {
    label: 'Export PDF',
    icon: 'Download',
    variant: 'outline',
    onClick: handleExport
  },
  {
    label: 'Reject',
    icon: 'XCircle',
    variant: 'destructive',
    onClick: () => setDialogState({ isOpen: true, action: 'reject' })
  },
  {
    label: 'Approve',
    icon: 'CheckCircle2',
    variant: 'success',
    onClick: () => setDialogState({ isOpen: true, action: 'approve' })
  }];


  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Breadcrumb />

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 md:gap-6 mb-6 md:mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                Invoice Details
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Review and manage invoice information
              </p>
            </div>
            <ActionToolbar actions={actions} className="flex-wrap" />
          </div>

          <div className="space-y-6 md:space-y-8">
            <InvoiceHeader invoice={mockInvoice} />
            <VendorInformation vendor={mockVendor} />
            <LineItemsTable lineItems={mockLineItems} currency={mockInvoice?.currency} />
            <AttachmentsSection attachments={mockAttachments} />
            <ApprovalTimeline timeline={mockTimeline} />
          </div>
        </div>
      </main>
      <MobileNavigation />
      <ApprovalDialog
        isOpen={dialogState?.isOpen}
        action={dialogState?.action}
        onClose={() => setDialogState({ isOpen: false, action: null })}
        onSubmit={dialogState?.action === 'approve' ? handleApprove : handleReject} />

    </div>);

};

export default InvoiceDetails;