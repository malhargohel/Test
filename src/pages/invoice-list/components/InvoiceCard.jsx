import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const InvoiceCard = ({ 
  invoice, 
  isSelected, 
  onSelect, 
  onViewDetails,
  onEdit,
  onDuplicate,
  onStatusChange 
}) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [showActions, setShowActions] = React.useState(false);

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

  return (
    <div className="card p-4">
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(invoice?.id)}
          className="mt-1 w-4 h-4 rounded border-border flex-shrink-0"
          aria-label={`Select invoice ${invoice?.invoiceNumber}`}
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex-1 min-w-0">
              <button
                onClick={() => onViewDetails(invoice?.id)}
                className="font-semibold text-primary hover:underline data-text text-base"
              >
                {invoice?.invoiceNumber}
              </button>
              <div className="flex items-center gap-2 mt-1">
                <Icon name="Building2" size={14} className="text-muted-foreground flex-shrink-0" />
                <span className="text-sm text-muted-foreground truncate">{invoice?.vendor}</span>
              </div>
            </div>
            
            <button
              onClick={() => setShowActions(!showActions)}
              className="p-2 hover:bg-muted rounded-lg transition-smooth flex-shrink-0"
              aria-label="Invoice actions"
            >
              <Icon name="MoreVertical" size={18} />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 mb-3">
            <div>
              <span className="text-xs text-muted-foreground block mb-1">Amount</span>
              <span className="font-semibold text-foreground data-text text-lg">
                ${invoice?.amount?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
            
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice?.status)}`}>
              {invoice?.status}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
            <div className="flex items-center gap-1">
              <Icon name="Calendar" size={14} />
              <span>
                {new Date(invoice.submissionDate)?.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}
              </span>
            </div>
          </div>

          <div className="mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">{invoice?.approvalStage}</span>
              <span className="text-xs text-muted-foreground">{invoice?.approvalProgress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${invoice?.approvalProgress}%` }}
              />
            </div>
          </div>

          {isExpanded && (
            <div className="pt-3 border-t border-border space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Category:</span>
                <span className="text-foreground">{invoice?.category}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Payment Terms:</span>
                <span className="text-foreground">{invoice?.paymentTerms}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Due Date:</span>
                <span className="text-foreground">
                  {new Date(invoice.dueDate)?.toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </span>
              </div>
            </div>
          )}

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-center gap-2 mt-3 py-2 text-sm text-primary hover:bg-muted rounded-lg transition-smooth"
          >
            <span>{isExpanded ? 'Show Less' : 'Show More'}</span>
            <Icon name={isExpanded ? 'ChevronUp' : 'ChevronDown'} size={16} />
          </button>
        </div>
      </div>
      {showActions && (
        <>
          <div 
            className="fixed inset-0 z-1000" 
            onClick={() => setShowActions(false)}
          />
          <div className="absolute right-4 top-16 w-48 dropdown z-1010">
            <div className="p-2">
              <button
                onClick={() => {
                  onViewDetails(invoice?.id);
                  setShowActions(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-smooth text-left"
              >
                <Icon name="Eye" size={16} />
                <span className="text-sm">View Details</span>
              </button>
              <button
                onClick={() => {
                  onEdit(invoice?.id);
                  setShowActions(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-smooth text-left"
              >
                <Icon name="Edit" size={16} />
                <span className="text-sm">Edit</span>
              </button>
              <button
                onClick={() => {
                  onDuplicate(invoice?.id);
                  setShowActions(false);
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
                      setShowActions(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-smooth text-left text-success"
                  >
                    <Icon name="CheckCircle" size={16} />
                    <span className="text-sm">Approve</span>
                  </button>
                  <button
                    onClick={() => {
                      onStatusChange(invoice?.id, 'Rejected');
                      setShowActions(false);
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
  );
};

export default InvoiceCard;