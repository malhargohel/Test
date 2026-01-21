import React from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const PersonalInfoForm = ({ formData, errors, onChange, onSave, isSaving }) => {
  return (
    <div className="bg-card rounded-xl p-6 md:p-8 shadow-md">
      <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-6">
        Personal Information
      </h2>
      <div className="space-y-4 md:space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <Input
            label="First Name"
            type="text"
            name="firstName"
            value={formData?.firstName}
            onChange={onChange}
            error={errors?.firstName}
            required
            placeholder="Enter first name"
          />
          <Input
            label="Last Name"
            type="text"
            name="lastName"
            value={formData?.lastName}
            onChange={onChange}
            error={errors?.lastName}
            required
            placeholder="Enter last name"
          />
        </div>

        <Input
          label="Email Address"
          type="email"
          name="email"
          value={formData?.email}
          onChange={onChange}
          error={errors?.email}
          required
          description="This email is used for login and notifications"
          placeholder="your.email@company.com"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <Input
            label="Phone Number"
            type="tel"
            name="phone"
            value={formData?.phone}
            onChange={onChange}
            error={errors?.phone}
            placeholder="+1 (555) 000-0000"
          />
          <Input
            label="Department"
            type="text"
            name="department"
            value={formData?.department}
            onChange={onChange}
            placeholder="Finance"
          />
        </div>

        <Input
          label="Job Title"
          type="text"
          name="jobTitle"
          value={formData?.jobTitle}
          onChange={onChange}
          placeholder="Senior Accountant"
        />

        <Input
          label="Employee ID"
          type="text"
          name="employeeId"
          value={formData?.employeeId}
          onChange={onChange}
          disabled
          description="This field cannot be modified"
        />

        <div className="flex justify-end pt-4">
          <Button
            variant="default"
            onClick={onSave}
            loading={isSaving}
            iconName="Save"
            iconPosition="left"
          >
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoForm;