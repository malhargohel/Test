import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const VendorSection = ({ formData, errors, handleInputChange, handleSelectChange }) => {
  const vendorOptions = [
    { value: 'vendor1', label: 'Acme Corporation', description: 'Technology Supplier' },
    { value: 'vendor2', label: 'Global Supplies Inc', description: 'Office Equipment' },
    { value: 'vendor3', label: 'Tech Solutions Ltd', description: 'Software Services' },
    { value: 'vendor4', label: 'Office Depot Pro', description: 'Stationery & Supplies' },
    { value: 'vendor5', label: 'Cloud Services Group', description: 'IT Infrastructure' }
  ];

  const paymentTermsOptions = [
    { value: 'net15', label: 'Net 15 Days' },
    { value: 'net30', label: 'Net 30 Days' },
    { value: 'net45', label: 'Net 45 Days' },
    { value: 'net60', label: 'Net 60 Days' },
    { value: 'immediate', label: 'Immediate Payment' },
    { value: 'cod', label: 'Cash on Delivery' }
  ];

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Building2" size={20} color="var(--color-primary)" />
        </div>
        <h2 className="text-xl font-semibold text-foreground">Vendor Information</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <Select
          label="Vendor Name"
          description="Search and select vendor from database"
          options={vendorOptions}
          value={formData?.vendorId}
          onChange={(value) => handleSelectChange('vendorId', value)}
          error={errors?.vendorId}
          required
          searchable
          placeholder="Select or search vendor"
        />

        <Input
          label="Vendor Contact"
          type="text"
          placeholder="Contact person name"
          value={formData?.vendorContact}
          onChange={(e) => handleInputChange('vendorContact', e?.target?.value)}
          error={errors?.vendorContact}
        />

        <Input
          label="Vendor Email"
          type="email"
          placeholder="vendor@company.com"
          value={formData?.vendorEmail}
          onChange={(e) => handleInputChange('vendorEmail', e?.target?.value)}
          error={errors?.vendorEmail}
          required
        />

        <Input
          label="Vendor Phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={formData?.vendorPhone}
          onChange={(e) => handleInputChange('vendorPhone', e?.target?.value)}
          error={errors?.vendorPhone}
        />

        <Input
          label="Invoice Number"
          type="text"
          placeholder="INV-2026-0001"
          value={formData?.invoiceNumber}
          onChange={(e) => handleInputChange('invoiceNumber', e?.target?.value)}
          error={errors?.invoiceNumber}
          required
          description="Vendor's invoice reference number"
        />

        <Select
          label="Payment Terms"
          options={paymentTermsOptions}
          value={formData?.paymentTerms}
          onChange={(value) => handleSelectChange('paymentTerms', value)}
          error={errors?.paymentTerms}
          required
          placeholder="Select payment terms"
        />
      </div>
    </div>
  );
};

export default VendorSection;