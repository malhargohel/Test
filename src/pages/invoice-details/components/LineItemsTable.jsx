import React from 'react';
import Icon from '../../../components/AppIcon';

const LineItemsTable = ({ lineItems, currency }) => {
  const calculateLineTotal = (item) => {
    const subtotal = item?.quantity * item?.unitPrice;
    const taxAmount = subtotal * (item?.taxRate / 100);
    return subtotal + taxAmount;
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground">
          Line Items
        </h2>
        <span className="text-xs md:text-sm text-muted-foreground caption">
          {lineItems?.length} {lineItems?.length === 1 ? 'item' : 'items'}
        </span>
      </div>
      <div className="overflow-x-auto -mx-4 md:-mx-6 lg:-mx-8">
        <div className="inline-block min-w-full align-middle px-4 md:px-6 lg:px-8">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 md:py-4 text-xs md:text-sm font-medium text-muted-foreground caption">
                  Description
                </th>
                <th className="text-right py-3 md:py-4 text-xs md:text-sm font-medium text-muted-foreground caption whitespace-nowrap">
                  Quantity
                </th>
                <th className="text-right py-3 md:py-4 text-xs md:text-sm font-medium text-muted-foreground caption whitespace-nowrap">
                  Unit Price
                </th>
                <th className="text-right py-3 md:py-4 text-xs md:text-sm font-medium text-muted-foreground caption whitespace-nowrap">
                  Tax Rate
                </th>
                <th className="text-right py-3 md:py-4 text-xs md:text-sm font-medium text-muted-foreground caption whitespace-nowrap">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {lineItems?.map((item, index) => (
                <tr key={item?.id} className="table-row">
                  <td className="py-3 md:py-4">
                    <div className="space-y-1">
                      <p className="text-sm md:text-base font-medium text-foreground">
                        {item?.description}
                      </p>
                      {item?.notes && (
                        <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">
                          {item?.notes}
                        </p>
                      )}
                      {item?.category && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-muted text-muted-foreground">
                          <Icon name="Tag" size={12} />
                          {item?.category}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 md:py-4 text-right">
                    <span className="text-sm md:text-base font-medium text-foreground data-text whitespace-nowrap">
                      {item?.quantity} {item?.unit}
                    </span>
                  </td>
                  <td className="py-3 md:py-4 text-right">
                    <span className="text-sm md:text-base font-medium text-foreground data-text whitespace-nowrap">
                      ${item?.unitPrice?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className="py-3 md:py-4 text-right">
                    <span className="text-sm md:text-base font-medium text-foreground data-text whitespace-nowrap">
                      {item?.taxRate}%
                    </span>
                  </td>
                  <td className="py-3 md:py-4 text-right">
                    <span className="text-sm md:text-base lg:text-lg font-semibold text-foreground data-text whitespace-nowrap">
                      ${calculateLineTotal(item)?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LineItemsTable;