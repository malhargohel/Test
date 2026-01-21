import React from 'react';
import Button from './Button';


const ActionToolbar = ({ 
  actions = [],
  className = '',
}) => {
  if (actions?.length === 0) return null;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {actions?.map((action, index) => (
        <Button
          key={index}
          variant={action?.variant || 'default'}
          size={action?.size || 'default'}
          onClick={action?.onClick}
          disabled={action?.disabled}
          loading={action?.loading}
          iconName={action?.icon}
          iconPosition={action?.iconPosition || 'left'}
          className={action?.className}
        >
          {action?.label}
        </Button>
      ))}
    </div>
  );
};

export default ActionToolbar;