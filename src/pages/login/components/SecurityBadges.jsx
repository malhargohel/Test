import React from 'react';
import Icon from '../../../components/AppIcon';

const SecurityBadges = () => {
  const securityFeatures = [
    {
      icon: 'Lock',
      label: 'SSL Encrypted',
      description: '256-bit encryption'
    },
    {
      icon: 'Shield',
      label: 'Data Protected',
      description: 'GDPR compliant'
    },
    {
      icon: 'CheckCircle',
      label: 'Verified Secure',
      description: 'ISO 27001 certified'
    }
  ];

  return (
    <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-border">
      <p className="text-xs md:text-sm text-center text-muted-foreground mb-3 md:mb-4">
        Your data is protected with enterprise-grade security
      </p>
      <div className="grid grid-cols-3 gap-2 md:gap-4">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-success/10 rounded-lg flex items-center justify-center mb-1 md:mb-2">
              <Icon name={feature?.icon} size={16} color="var(--color-success)" className="md:w-5 md:h-5" />
            </div>
            <p className="text-xs md:text-sm font-medium text-foreground mb-0.5">
              {feature?.label}
            </p>
            <p className="text-[10px] md:text-xs text-muted-foreground">
              {feature?.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityBadges;