import React from 'react';
import Icon from '../../../components/AppIcon';

const InvoiceHeader = ({ invoice }) => {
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

  const getPriorityColor = (priority) => {
    const colors = {
      'Low': 'text-muted-foreground',
      'Medium': 'text-warning',
      'High': 'text-error',
      'Urgent': 'text-error'
    };
    return colors?.[priority] || 'text-muted-foreground';
  };

  return (
    <div className="card">
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 md:gap-6">
        <div className="flex-1 space-y-4 md:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 md:gap-4">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground">
              Invoice #{invoice?.invoiceNumber}
            </h1>
            <span className={`inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-sm md:text-base font-medium ${getStatusColor(invoice?.status)}`}>
              <Icon name="Circle" size={8} className="fill-current" />
              {invoice?.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="space-y-1 md:space-y-2">
              <p className="text-xs md:text-sm text-muted-foreground caption">Invoice Date</p>
              <p className="text-sm md:text-base lg:text-lg font-medium text-foreground data-text">
                {new Date(invoice.invoiceDate)?.toLocaleDateString('en-US', { 
                  month: '2-digit', 
                  day: '2-digit', 
                  year: 'numeric' 
                })}
              </p>
            </div>

            <div className="space-y-1 md:space-y-2">
              <p className="text-xs md:text-sm text-muted-foreground caption">Due Date</p>
              <p className="text-sm md:text-base lg:text-lg font-medium text-foreground data-text">
                {new Date(invoice.dueDate)?.toLocaleDateString('en-US', { 
                  month: '2-digit', 
                  day: '2-digit', 
                  year: 'numeric' 
                })}
              </p>
            </div>

            <div className="space-y-1 md:space-y-2">
              <p className="text-xs md:text-sm text-muted-foreground caption">Priority</p>
              <div className="flex items-center gap-2">
                <Icon name="Flag" size={16} className={getPriorityColor(invoice?.priority)} />
                <p className={`text-sm md:text-base lg:text-lg font-medium ${getPriorityColor(invoice?.priority)}`}>
                  {invoice?.priority}
                </p>
              </div>
            </div>

            <div className="space-y-1 md:space-y-2">
              <p className="text-xs md:text-sm text-muted-foreground caption">Category</p>
              <p className="text-sm md:text-base lg:text-lg font-medium text-foreground">
                {invoice?.category}
              </p>
            </div>

            <div className="space-y-1 md:space-y-2">
              <p className="text-xs md:text-sm text-muted-foreground caption">Payment Terms</p>
              <p className="text-sm md:text-base lg:text-lg font-medium text-foreground">
                {invoice?.paymentTerms}
              </p>
            </div>

            <div className="space-y-1 md:space-y-2">
              <p className="text-xs md:text-sm text-muted-foreground caption">Currency</p>
              <p className="text-sm md:text-base lg:text-lg font-medium text-foreground data-text">
                {invoice?.currency}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 rounded-xl p-4 md:p-6 lg:p-8 min-w-0 lg:min-w-[280px]">
          <p className="text-xs md:text-sm text-muted-foreground caption mb-2">Total Amount</p>
          <p className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary data-text">
            ${invoice?.totalAmount?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <div className="mt-4 md:mt-6 space-y-2 md:space-y-3">
            <div className="flex justify-between text-xs md:text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium text-foreground data-text">
                ${invoice?.subtotal?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex justify-between text-xs md:text-sm">
              <span className="text-muted-foreground">Tax ({invoice?.taxRate}%)</span>
              <span className="font-medium text-foreground data-text">
                ${invoice?.taxAmount?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceHeader;