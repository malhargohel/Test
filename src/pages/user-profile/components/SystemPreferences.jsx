import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const SystemPreferences = ({ 
  preferences, 
  onChange, 
  onSave, 
  isSaving 
}) => {
  const currencyOptions = [
    { value: "USD", label: "US Dollar (USD)" },
    { value: "EUR", label: "Euro (EUR)" },
    { value: "GBP", label: "British Pound (GBP)" },
    { value: "JPY", label: "Japanese Yen (JPY)" },
    { value: "CAD", label: "Canadian Dollar (CAD)" },
    { value: "AUD", label: "Australian Dollar (AUD)" },
    { value: "INR", label: "Indian Rupee (INR)" }
  ];

  const dateFormatOptions = [
    { value: "MM/DD/YYYY", label: "MM/DD/YYYY (US Format)" },
    { value: "DD/MM/YYYY", label: "DD/MM/YYYY (European Format)" },
    { value: "YYYY-MM-DD", label: "YYYY-MM-DD (ISO Format)" },
    { value: "DD-MMM-YYYY", label: "DD-MMM-YYYY (e.g., 03-Jan-2026)" }
  ];

  const languageOptions = [
    { value: "en", label: "English" },
    { value: "es", label: "Spanish" },
    { value: "fr", label: "French" },
    { value: "de", label: "German" },
    { value: "it", label: "Italian" },
    { value: "pt", label: "Portuguese" },
    { value: "ja", label: "Japanese" }
  ];

  const dashboardLayoutOptions = [
    { value: "default", label: "Default Layout", description: "Standard dashboard with all widgets" },
    { value: "compact", label: "Compact Layout", description: "Condensed view with essential information" },
    { value: "detailed", label: "Detailed Layout", description: "Expanded view with comprehensive data" }
  ];

  const timeZoneOptions = [
    { value: "America/New_York", label: "Eastern Time (ET)" },
    { value: "America/Chicago", label: "Central Time (CT)" },
    { value: "America/Denver", label: "Mountain Time (MT)" },
    { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
    { value: "Europe/London", label: "London (GMT)" },
    { value: "Europe/Paris", label: "Paris (CET)" },
    { value: "Asia/Tokyo", label: "Tokyo (JST)" }
  ];

  return (
    <div className="bg-card rounded-xl p-6 md:p-8 shadow-md">
      <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-6">
        System Preferences
      </h2>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <Select
            label="Default Currency"
            description="Currency used for new invoices"
            options={currencyOptions}
            value={preferences?.currency}
            onChange={(value) => onChange('currency', value)}
            required
          />

          <Select
            label="Date Format"
            description="How dates are displayed"
            options={dateFormatOptions}
            value={preferences?.dateFormat}
            onChange={(value) => onChange('dateFormat', value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <Select
            label="Language"
            description="Interface language"
            options={languageOptions}
            value={preferences?.language}
            onChange={(value) => onChange('language', value)}
            required
          />

          <Select
            label="Time Zone"
            description="Your local time zone"
            options={timeZoneOptions}
            value={preferences?.timeZone}
            onChange={(value) => onChange('timeZone', value)}
            searchable
            required
          />
        </div>

        <Select
          label="Dashboard Layout"
          description="Choose your preferred dashboard view"
          options={dashboardLayoutOptions}
          value={preferences?.dashboardLayout}
          onChange={(value) => onChange('dashboardLayout', value)}
          required
        />

        <div className="flex justify-end pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={onSave}
            loading={isSaving}
            iconName="Settings"
            iconPosition="left"
          >
            Save Preferences
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SystemPreferences;