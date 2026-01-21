import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MobileNavigation from '../../components/ui/MobileNavigation';
import ActionToolbar from '../../components/ui/ActionToolbar';
import VendorSection from './components/VendorSection';
import ExpenseCategorySection from '../components/ExpenseCategorySection';
import LineItemsSection from './components/LineItemsSection';
import FileUploadSection from './components/FileUploadSection';
import CurrencySection from './components/CurrencySection';
import Icon from '../../components/AppIcon';

const CreateInvoice = () => {
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    vendorId: '',
    vendorContact: '',
    vendorEmail: '',
    vendorPhone: '',
    invoiceNumber: '',
    paymentTerms: '',
    category: '',
    subcategory: '',
    bookingDate: new Date()?.toISOString()?.split('T')?.[0],
    dueDate: '',
    description: '',
    currency: 'USD'
  });

  const [lineItems, setLineItems] = useState([
    {
      id: Date.now(),
      description: '',
      quantity: '',
      unitPrice: '',
      taxRate: ''
    }
  ]);

  const [attachments, setAttachments] = useState([]);

  useEffect(() => {
    const autoSaveInterval = setInterval(() => {
      handleAutoSave();
    }, 60000);

    return () => clearInterval(autoSaveInterval);
  }, [formData, lineItems, attachments]);

  const handleAutoSave = () => {
    const draftData = {
      formData,
      lineItems,
      attachments: attachments?.map(a => ({ id: a?.id, name: a?.name, size: a?.size, type: a?.type })),
      savedAt: new Date()?.toISOString()
    };
    localStorage.setItem('invoice_draft', JSON.stringify(draftData));
    setLastSaved(new Date());
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSelectChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleLineItemChange = (id, field, value) => {
    setLineItems(prev =>
      prev?.map(item =>
        item?.id === id ? { ...item, [field]: value } : item
      )
    );
    if (errors?.[`lineItem_${id}_${field}`]) {
      setErrors(prev => ({ ...prev, [`lineItem_${id}_${field}`]: '' }));
    }
  };

  const addLineItem = () => {
    setLineItems(prev => [
      ...prev,
      {
        id: Date.now(),
        description: '',
        quantity: '',
        unitPrice: '',
        taxRate: ''
      }
    ]);
  };

  const removeLineItem = (id) => {
    if (lineItems?.length > 1) {
      setLineItems(prev => prev?.filter(item => item?.id !== id));
    }
  };

  const handleFileUpload = (files) => {
    const newAttachments = Array.from(files)?.map(file => {
      const attachment = {
        id: Date.now() + Math.random(),
        name: file?.name,
        size: file?.size,
        type: file?.type,
        file: file
      };

      if (file?.type?.startsWith('image/')) {
        attachment.preview = URL.createObjectURL(file);
      }

      return attachment;
    });

    setAttachments(prev => [...prev, ...newAttachments]);
  };

  const removeAttachment = (id) => {
    setAttachments(prev => {
      const attachment = prev?.find(a => a?.id === id);
      if (attachment?.preview) {
        URL.revokeObjectURL(attachment?.preview);
      }
      return prev?.filter(a => a?.id !== id);
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.vendorId) newErrors.vendorId = 'Vendor is required';
    if (!formData?.vendorEmail) newErrors.vendorEmail = 'Vendor email is required';
    if (!formData?.invoiceNumber) newErrors.invoiceNumber = 'Invoice number is required';
    if (!formData?.paymentTerms) newErrors.paymentTerms = 'Payment terms are required';
    if (!formData?.category) newErrors.category = 'Category is required';
    if (!formData?.subcategory) newErrors.subcategory = 'Subcategory is required';
    if (!formData?.bookingDate) newErrors.bookingDate = 'Booking date is required';
    if (!formData?.dueDate) newErrors.dueDate = 'Due date is required';
    if (!formData?.currency) newErrors.currency = 'Currency is required';

    lineItems?.forEach(item => {
      if (!item?.description) {
        newErrors[`lineItem_${item.id}_description`] = 'Description is required';
      }
      if (!item?.quantity || parseFloat(item?.quantity) <= 0) {
        newErrors[`lineItem_${item.id}_quantity`] = 'Valid quantity is required';
      }
      if (!item?.unitPrice || parseFloat(item?.unitPrice) <= 0) {
        newErrors[`lineItem_${item.id}_unitPrice`] = 'Valid unit price is required';
      }
    });

    if (attachments?.length === 0) {
      newErrors.attachments = 'At least one attachment is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSaveDraft = async () => {
    setIsSaving(true);
    
    setTimeout(() => {
      handleAutoSave();
      setIsSaving(false);
      alert('Draft saved successfully! You can continue editing later.');
    }, 1000);
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      alert('Please fill in all required fields correctly.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      localStorage.removeItem('invoice_draft');
      setIsSubmitting(false);
      alert('Invoice submitted successfully for approval!');
      navigate('/invoice-list');
    }, 1500);
  };

  const handleDuplicatePrevious = () => {
    const mockPreviousInvoice = {
      vendorId: 'vendor1',
      vendorContact: 'John Smith',
      vendorEmail: 'john.smith@acmecorp.com',
      vendorPhone: '+1 (555) 123-4567',
      invoiceNumber: 'INV-2026-0042',
      paymentTerms: 'net30',
      category: 'software',
      subcategory: 'saas',
      bookingDate: '2026-01-01',
      dueDate: '2026-01-31',
      description: 'Monthly SaaS subscription renewal',
      currency: 'USD'
    };

    const mockLineItems = [
      {
        id: Date.now(),
        description: 'Cloud Storage Service - Premium Plan',
        quantity: '1',
        unitPrice: '299.00',
        taxRate: '8.5'
      }
    ];

    setFormData(mockPreviousInvoice);
    setLineItems(mockLineItems);
    alert('Previous invoice duplicated! You can now modify the details.');
  };

  const toolbarActions = [
    {
      label: 'Duplicate Previous',
      variant: 'outline',
      icon: 'Copy',
      onClick: handleDuplicatePrevious,
      className: 'hidden md:flex'
    },
    {
      label: 'Save Draft',
      variant: 'secondary',
      icon: 'Save',
      onClick: handleSaveDraft,
      loading: isSaving
    },
    {
      label: 'Submit for Approval',
      variant: 'default',
      icon: 'Send',
      onClick: handleSubmit,
      loading: isSubmitting
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <Breadcrumb />

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 md:mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                Create New Invoice
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Fill in the details below to create a new expense invoice
              </p>
            </div>

            <div className="hidden md:block">
              <ActionToolbar actions={toolbarActions} />
            </div>
          </div>

          {lastSaved && (
            <div className="mb-4 md:mb-6 p-3 md:p-4 bg-success/10 rounded-lg border border-success/20 flex items-center gap-2">
              <Icon name="CheckCircle" size={18} color="var(--color-success)" className="flex-shrink-0" />
              <p className="text-sm text-success-foreground">
                Auto-saved at {lastSaved?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          )}

          <div className="space-y-4 md:space-y-6">
            <VendorSection
              formData={formData}
              errors={errors}
              handleInputChange={handleInputChange}
              handleSelectChange={handleSelectChange}
            />

            <ExpenseCategorySection
              formData={formData}
              errors={errors}
              handleSelectChange={handleSelectChange}
              handleInputChange={handleInputChange}
            />

            <CurrencySection
              formData={formData}
              handleSelectChange={handleSelectChange}
              errors={errors}
            />

            <LineItemsSection
              lineItems={lineItems}
              handleLineItemChange={handleLineItemChange}
              addLineItem={addLineItem}
              removeLineItem={removeLineItem}
              errors={errors}
            />

            <FileUploadSection
              attachments={attachments}
              handleFileUpload={handleFileUpload}
              removeAttachment={removeAttachment}
              errors={errors}
            />
          </div>

          <div className="mt-6 md:mt-8 flex flex-col md:hidden gap-3">
            {toolbarActions?.map((action, index) => (
              <button
                key={index}
                onClick={action?.onClick}
                disabled={action?.loading}
                className={`
                  btn w-full
                  ${action?.variant === 'default' ? 'bg-primary text-primary-foreground' : ''}
                  ${action?.variant === 'secondary' ? 'bg-secondary text-secondary-foreground' : ''}
                  ${action?.variant === 'outline' ? 'border-2 border-border bg-transparent' : ''}
                `}
              >
                {action?.loading ? (
                  <Icon name="Loader2" size={20} className="animate-spin" />
                ) : (
                  <Icon name={action?.icon} size={20} />
                )}
                <span className="ml-2">{action?.label}</span>
              </button>
            ))}
          </div>
        </div>
      </main>
      <MobileNavigation />
    </div>
  );
};

export default CreateInvoice;