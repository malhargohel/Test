import React from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const ExpenseCategorySection = ({ formData, errors, handleSelectChange, handleInputChange }) => {
  const categoryOptions = [
    { value: 'travel', label: 'Travel & Transportation', description: 'Flights, hotels, car rentals' },
    { value: 'office', label: 'Office Supplies', description: 'Stationery, equipment, furniture' },
    { value: 'software', label: 'Software & Subscriptions', description: 'SaaS, licenses, tools' },
    { value: 'marketing', label: 'Marketing & Advertising', description: 'Campaigns, promotions, events' },
    { value: 'utilities', label: 'Utilities & Services', description: 'Internet, phone, electricity' },
    { value: 'professional', label: 'Professional Services', description: 'Consulting, legal, accounting' },
    { value: 'meals', label: 'Meals & Entertainment', description: 'Client dinners, team events' },
    { value: 'training', label: 'Training & Development', description: 'Courses, conferences, workshops' }
  ];

  const subcategoryMap = {
    travel: [
      { value: 'flight', label: 'Flight Tickets' },
      { value: 'hotel', label: 'Hotel Accommodation' },
      { value: 'car', label: 'Car Rental' },
      { value: 'taxi', label: 'Taxi & Ride Share' },
      { value: 'parking', label: 'Parking Fees' }
    ],
    office: [
      { value: 'stationery', label: 'Stationery Items' },
      { value: 'furniture', label: 'Office Furniture' },
      { value: 'equipment', label: 'Office Equipment' },
      { value: 'supplies', label: 'General Supplies' }
    ],
    software: [
      { value: 'saas', label: 'SaaS Subscriptions' },
      { value: 'license', label: 'Software Licenses' },
      { value: 'cloud', label: 'Cloud Services' },
      { value: 'tools', label: 'Development Tools' }
    ],
    marketing: [
      { value: 'digital', label: 'Digital Marketing' },
      { value: 'print', label: 'Print Advertising' },
      { value: 'events', label: 'Event Marketing' },
      { value: 'social', label: 'Social Media' }
    ],
    utilities: [
      { value: 'internet', label: 'Internet Service' },
      { value: 'phone', label: 'Phone Service' },
      { value: 'electricity', label: 'Electricity' },
      { value: 'water', label: 'Water & Utilities' }
    ],
    professional: [
      { value: 'consulting', label: 'Consulting Services' },
      { value: 'legal', label: 'Legal Services' },
      { value: 'accounting', label: 'Accounting Services' },
      { value: 'audit', label: 'Audit Services' }
    ],
    meals: [
      { value: 'client', label: 'Client Meals' },
      { value: 'team', label: 'Team Meals' },
      { value: 'entertainment', label: 'Entertainment' }
    ],
    training: [
      { value: 'course', label: 'Online Courses' },
      { value: 'conference', label: 'Conferences' },
      { value: 'workshop', label: 'Workshops' },
      { value: 'certification', label: 'Certifications' }
    ]
  };

  const subcategoryOptions = formData?.category ? subcategoryMap?.[formData?.category] || [] : [];

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="FolderOpen" size={20} color="var(--color-accent)" />
        </div>
        <h2 className="text-xl font-semibold text-foreground">Expense Category</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <Select
          label="Primary Category"
          description="Select the main expense category"
          options={categoryOptions}
          value={formData?.category}
          onChange={(value) => handleSelectChange('category', value)}
          error={errors?.category}
          required
          searchable
          placeholder="Choose category"
        />

        <Select
          label="Subcategory"
          description="Select specific expense type"
          options={subcategoryOptions}
          value={formData?.subcategory}
          onChange={(value) => handleSelectChange('subcategory', value)}
          error={errors?.subcategory}
          required
          disabled={!formData?.category}
          placeholder={formData?.category ? "Choose subcategory" : "Select category first"}
        />

        <Input
          label="Booking Date"
          type="date"
          value={formData?.bookingDate}
          onChange={(e) => handleInputChange('bookingDate', e?.target?.value)}
          error={errors?.bookingDate}
          required
          description="Date when expense was incurred"
        />

        <Input
          label="Due Date"
          type="date"
          value={formData?.dueDate}
          onChange={(e) => handleInputChange('dueDate', e?.target?.value)}
          error={errors?.dueDate}
          required
          description="Payment due date"
        />

        <div className="md:col-span-2">
          <Input
            label="Expense Description"
            type="text"
            placeholder="Brief description of the expense purpose"
            value={formData?.description}
            onChange={(e) => handleInputChange('description', e?.target?.value)}
            error={errors?.description}
            description="Provide context for this expense"
          />
        </div>
      </div>
    </div>
  );
};

export default ExpenseCategorySection;