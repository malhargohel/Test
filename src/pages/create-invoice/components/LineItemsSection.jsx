import React from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const LineItemsSection = ({ lineItems, handleLineItemChange, addLineItem, removeLineItem, errors }) => {
  const calculateLineTotal = (item) => {
    const quantity = parseFloat(item?.quantity) || 0;
    const unitPrice = parseFloat(item?.unitPrice) || 0;
    const taxRate = parseFloat(item?.taxRate) || 0;
    
    let subtotal = quantity * unitPrice;
    const taxAmount = (subtotal * taxRate) / 100;
    return subtotal + taxAmount;
  };

  const calculateTotals = () => {
    let subtotal = 0;
    let totalTax = 0;

    lineItems?.forEach(item => {
      const quantity = parseFloat(item?.quantity) || 0;
      const unitPrice = parseFloat(item?.unitPrice) || 0;
      const taxRate = parseFloat(item?.taxRate) || 0;
      
      const itemSubtotal = quantity * unitPrice;
      const itemTax = (itemSubtotal * taxRate) / 100;
      
      subtotal += itemSubtotal;
      totalTax += itemTax;
    });

    return {
      subtotal: subtotal?.toFixed(2),
      tax: totalTax?.toFixed(2),
      total: (subtotal + totalTax)?.toFixed(2)
    };
  };

  const totals = calculateTotals();

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Receipt" size={20} color="var(--color-success)" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">Line Items</h2>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          onClick={addLineItem}
        >
          Add Item
        </Button>
      </div>
      <div className="space-y-4">
        {lineItems?.map((item, index) => (
          <div key={item?.id} className="p-4 md:p-6 bg-muted rounded-xl border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground caption">
                Item #{index + 1}
              </span>
              {lineItems?.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Trash2"
                  onClick={() => removeLineItem(item?.id)}
                  className="text-destructive hover:text-destructive"
                >
                  Remove
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <Input
                  label="Description"
                  type="text"
                  placeholder="Item description"
                  value={item?.description}
                  onChange={(e) => handleLineItemChange(item?.id, 'description', e?.target?.value)}
                  error={errors?.[`lineItem_${item?.id}_description`]}
                  required
                />
              </div>

              <Input
                label="Quantity"
                type="number"
                placeholder="0"
                value={item?.quantity}
                onChange={(e) => handleLineItemChange(item?.id, 'quantity', e?.target?.value)}
                error={errors?.[`lineItem_${item?.id}_quantity`]}
                required
                min="0"
                step="0.01"
              />

              <Input
                label="Unit Price"
                type="number"
                placeholder="0.00"
                value={item?.unitPrice}
                onChange={(e) => handleLineItemChange(item?.id, 'unitPrice', e?.target?.value)}
                error={errors?.[`lineItem_${item?.id}_unitPrice`]}
                required
                min="0"
                step="0.01"
              />

              <Input
                label="Tax Rate (%)"
                type="number"
                placeholder="0"
                value={item?.taxRate}
                onChange={(e) => handleLineItemChange(item?.id, 'taxRate', e?.target?.value)}
                error={errors?.[`lineItem_${item?.id}_taxRate`]}
                min="0"
                max="100"
                step="0.01"
              />

              <div className="flex flex-col justify-end">
                <label className="text-sm font-medium text-foreground mb-2">Line Total</label>
                <div className="h-12 px-4 rounded-xl bg-background border border-border flex items-center">
                  <span className="text-base font-semibold text-foreground data-text">
                    ${calculateLineTotal(item)?.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 md:p-6 bg-primary/5 rounded-xl border border-primary/20">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm md:text-base text-muted-foreground">Subtotal:</span>
            <span className="text-base md:text-lg font-semibold text-foreground data-text">
              ${totals?.subtotal}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm md:text-base text-muted-foreground">Total Tax:</span>
            <span className="text-base md:text-lg font-semibold text-foreground data-text">
              ${totals?.tax}
            </span>
          </div>
          <div className="pt-3 border-t border-border flex items-center justify-between">
            <span className="text-base md:text-lg font-semibold text-foreground">Grand Total:</span>
            <span className="text-xl md:text-2xl font-bold text-primary data-text">
              ${totals?.total}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LineItemsSection;