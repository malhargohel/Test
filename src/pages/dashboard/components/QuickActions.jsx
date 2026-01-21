import React from 'react';
import Button from '../../../components/ui/Button';
import { useNavigate } from 'react-router-dom';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      label: 'Create New Invoice',
      icon: 'FilePlus',
      variant: 'default',
      onClick: () => navigate('/create-invoice')
    },
    {
      label: 'View All Invoices',
      icon: 'FileText',
      variant: 'outline',
      onClick: () => navigate('/invoice-list')
    },
    {
      label: 'Generate Report',
      icon: 'BarChart3',
      variant: 'secondary',
      onClick: () => console.log('Generate report')
    }
  ];

  return (
    <div className="card p-4 md:p-6 lg:p-8">
      <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-4 md:mb-6">
        Quick Actions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {actions?.map((action, index) => (
          <Button
            key={index}
            variant={action?.variant}
            iconName={action?.icon}
            iconPosition="left"
            onClick={action?.onClick}
            fullWidth
            size="lg"
          >
            {action?.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;