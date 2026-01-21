import React from 'react';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const NotificationPreferences = ({ 
  preferences, 
  onChange, 
  onSave, 
  isSaving 
}) => {
  const notificationCategories = [
    {
      title: "Invoice Notifications",
      items: [
        { id: "invoiceCreated", label: "New invoice created", description: "Get notified when you create a new invoice" },
        { id: "invoiceApproved", label: "Invoice approved", description: "Receive alerts when your invoices are approved" },
        { id: "invoiceRejected", label: "Invoice rejected", description: "Get notified if an invoice is rejected with comments" },
        { id: "invoicePayment", label: "Payment processed", description: "Alerts when invoice payments are completed" }
      ]
    },
    {
      title: "System Notifications",
      items: [
        { id: "systemUpdates", label: "System updates", description: "Important updates about the platform" },
        { id: "maintenanceAlerts", label: "Maintenance alerts", description: "Scheduled maintenance notifications" },
        { id: "securityAlerts", label: "Security alerts", description: "Critical security-related notifications" }
      ]
    },
    {
      title: "Communication Preferences",
      items: [
        { id: "emailDigest", label: "Daily email digest", description: "Summary of daily activities and pending items" },
        { id: "weeklyReport", label: "Weekly report", description: "Comprehensive weekly expense report" },
        { id: "marketingEmails", label: "Marketing emails", description: "Product updates and feature announcements" }
      ]
    }
  ];

  return (
    <div className="bg-card rounded-xl p-6 md:p-8 shadow-md">
      <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-6">
        Notification Preferences
      </h2>
      <div className="space-y-6 md:space-y-8">
        {notificationCategories?.map((category, categoryIndex) => (
          <div key={categoryIndex}>
            <h3 className="text-lg font-heading font-medium text-foreground mb-4">
              {category?.title}
            </h3>
            <div className="space-y-4">
              {category?.items?.map((item) => (
                <div key={item?.id} className="flex items-start gap-3 p-4 bg-muted rounded-lg">
                  <Checkbox
                    checked={preferences?.[item?.id]}
                    onChange={(e) => onChange(item?.id, e?.target?.checked)}
                    className="mt-1"
                  />
                  <div className="flex-1 min-w-0">
                    <label className="text-sm md:text-base font-medium text-foreground cursor-pointer">
                      {item?.label}
                    </label>
                    <p className="text-xs md:text-sm text-muted-foreground mt-1">
                      {item?.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="flex justify-end pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={onSave}
            loading={isSaving}
            iconName="Bell"
            iconPosition="left"
          >
            Save Preferences
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotificationPreferences;