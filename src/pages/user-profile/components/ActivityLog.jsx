import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActivityLog = ({ activities, onLoadMore, hasMore, isLoading }) => {
  const getActivityIcon = (type) => {
    const iconMap = {
      login: 'LogIn',
      logout: 'LogOut',
      password_change: 'Lock',
      profile_update: 'User',
      invoice_create: 'FilePlus',
      invoice_approve: 'CheckCircle',
      settings_change: 'Settings',
      security: 'Shield'
    };
    return iconMap?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colorMap = {
      login: 'text-success',
      logout: 'text-muted-foreground',
      password_change: 'text-warning',
      profile_update: 'text-primary',
      invoice_create: 'text-accent',
      invoice_approve: 'text-success',
      settings_change: 'text-primary',
      security: 'text-error'
    };
    return colorMap?.[type] || 'text-foreground';
  };

  return (
    <div className="bg-card rounded-xl p-6 md:p-8 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
          Activity Log
        </h2>
        <Button
          variant="outline"
          size="sm"
          iconName="Download"
          iconPosition="left"
        >
          Export
        </Button>
      </div>
      <div className="space-y-4">
        {activities?.map((activity, index) => (
          <div
            key={activity?.id}
            className="flex items-start gap-4 p-4 bg-muted rounded-lg hover:bg-muted/80 transition-smooth"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${getActivityColor(activity?.type)} bg-current/10`}>
              <Icon 
                name={getActivityIcon(activity?.type)} 
                size={20} 
                className={getActivityColor(activity?.type)}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm md:text-base font-medium text-foreground">
                {activity?.action}
              </p>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">
                {activity?.details}
              </p>
              <div className="flex flex-wrap items-center gap-2 md:gap-4 mt-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Icon name="Clock" size={12} />
                  {activity?.timestamp}
                </span>
                <span className="flex items-center gap-1">
                  <Icon name="MapPin" size={12} />
                  {activity?.location}
                </span>
                <span className="flex items-center gap-1">
                  <Icon name={activity?.deviceIcon} size={12} />
                  {activity?.device}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {hasMore && (
        <div className="flex justify-center mt-6">
          <Button
            variant="outline"
            onClick={onLoadMore}
            loading={isLoading}
            iconName="ChevronDown"
            iconPosition="right"
          >
            Load More Activities
          </Button>
        </div>
      )}
    </div>
  );
};

export default ActivityLog;