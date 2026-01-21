import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentInvoicesTable = ({ invoices, onViewDetails }) => {
  const getStatusColor = (status) => {
    const colors = {
      'Approved': 'bg-success/10 text-success',
      'Pending': 'bg-warning/10 text-warning',
      'Rejected': 'bg-error/10 text-error',
      'Draft': 'bg-muted text-muted-foreground'
    };
    return colors?.[status] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="card p-4 md:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
          Recent Invoices
        </h2>
        <Button variant="ghost" iconName="ArrowRight" iconPosition="right" size="sm">
          View All
        </Button>
      </div>
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Invoice #</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Vendor</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {invoices?.map((invoice) => (
              <tr key={invoice?.id} className="table-row">
                <td className="py-4 px-4">
                  <span className="font-medium text-foreground data-text">{invoice?.invoiceNumber}</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon name="Building2" size={16} color="var(--color-primary)" />
                    </div>
                    <span className="text-foreground">{invoice?.vendor}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="font-medium text-foreground data-text">{invoice?.amount}</span>
                </td>
                <td className="py-4 px-4">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-medium ${getStatusColor(invoice?.status)}`}>
                    {invoice?.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-muted-foreground">{invoice?.date}</span>
                </td>
                <td className="py-4 px-4">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    iconName="Eye"
                    onClick={() => onViewDetails(invoice?.id)}
                  >
                    View
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile/Tablet Card View */}
      <div className="lg:hidden space-y-3 md:space-y-4">
        {invoices?.map((invoice) => (
          <div key={invoice?.id} className="p-4 rounded-xl border border-border bg-card hover:bg-muted transition-smooth">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">Invoice Number</p>
                <p className="font-medium text-foreground data-text">{invoice?.invoiceNumber}</p>
              </div>
              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-medium ${getStatusColor(invoice?.status)}`}>
                {invoice?.status}
              </span>
            </div>
            
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon name="Building2" size={18} color="var(--color-primary)" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-muted-foreground">Vendor</p>
                <p className="font-medium text-foreground truncate">{invoice?.vendor}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Amount</p>
                <p className="font-semibold text-lg text-foreground data-text">{invoice?.amount}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground mb-1">Date</p>
                <p className="text-sm text-foreground">{invoice?.date}</p>
              </div>
            </div>

            <Button 
              variant="outline" 
              fullWidth 
              iconName="Eye" 
              iconPosition="left"
              className="mt-3"
              onClick={() => onViewDetails(invoice?.id)}
            >
              View Details
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentInvoicesTable;