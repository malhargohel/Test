import React from 'react';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const CurrencySection = ({ formData, handleSelectChange, errors }) => {
  const currencyOptions = [
    { value: 'USD', label: 'USD - US Dollar', description: '$' },
    { value: 'EUR', label: 'EUR - Euro', description: '€' },
    { value: 'GBP', label: 'GBP - British Pound', description: '£' },
    { value: 'JPY', label: 'JPY - Japanese Yen', description: '¥' },
    { value: 'CAD', label: 'CAD - Canadian Dollar', description: 'C$' },
    { value: 'AUD', label: 'AUD - Australian Dollar', description: 'A$' },
    { value: 'CHF', label: 'CHF - Swiss Franc', description: 'CHF' },
    { value: 'CNY', label: 'CNY - Chinese Yuan', description: '¥' },
    { value: 'INR', label: 'INR - Indian Rupee', description: '₹' }
  ];

  const exchangeRates = {
    USD: 1.00,
    EUR: 0.92,
    GBP: 0.79,
    JPY: 149.50,
    CAD: 1.35,
    AUD: 1.52,
    CHF: 0.88,
    CNY: 7.24,
    INR: 83.12
  };

  const getConversionInfo = () => {
    if (!formData?.currency || formData?.currency === 'USD') return null;
    
    const rate = exchangeRates?.[formData?.currency];
    const symbol = currencyOptions?.find(c => c?.value === formData?.currency)?.description || '';
    
    return {
      rate: rate?.toFixed(4),
      symbol
    };
  };

  const conversionInfo = getConversionInfo();

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
          <Icon name="DollarSign" size={20} color="var(--color-secondary)" />
        </div>
        <h2 className="text-xl font-semibold text-foreground">Currency Settings</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <Select
          label="Invoice Currency"
          description="Select the currency for this invoice"
          options={currencyOptions}
          value={formData?.currency}
          onChange={(value) => handleSelectChange('currency', value)}
          error={errors?.currency}
          required
          searchable
          placeholder="Choose currency"
        />

        {conversionInfo && (
          <div className="flex flex-col justify-end">
            <label className="text-sm font-medium text-foreground mb-2">Exchange Rate</label>
            <div className="h-12 px-4 rounded-xl bg-muted border border-border flex items-center justify-between">
              <span className="text-sm text-muted-foreground">1 USD =</span>
              <span className="text-base font-semibold text-foreground data-text">
                {conversionInfo?.rate} {conversionInfo?.symbol}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2 caption">
              Rate as of {new Date()?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        )}
      </div>
      {conversionInfo && (
        <div className="mt-4 p-4 bg-secondary/5 rounded-lg border border-secondary/20">
          <div className="flex items-start gap-2">
            <Icon name="Info" size={16} color="var(--color-secondary)" className="mt-0.5 flex-shrink-0" />
            <p className="text-sm text-muted-foreground">
              All amounts will be calculated in {formData?.currency}. The system will automatically convert to USD for reporting purposes using the current exchange rate.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CurrencySection;