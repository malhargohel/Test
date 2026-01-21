import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = ({ notifications }) => {
  const [showAll, setShowAll] = useState(false);
  const displayNotifications = showAll ? notifications : notifications?.slice(0, 3);

  const getNotificationIcon = (type) => {
    const icons = {
      'approval': 'CheckCircle',
      'rejection': 'XCircle',
      'reminder': 'Clock',
      'update': 'Bell'
    };
    return icons?.[type] || 'Bell';
  };

  const getNotificationColor = (type) => {
    const colors = {
      'approval': 'text-success',
      'rejection': 'text-error',
      'reminder': 'text-warning',
      'update': 'text-primary'
    };
    return colors?.[type] || 'text-muted-foreground';
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date('2026-01-03T11:33:26');
    const notifTime = new Date(timestamp);
    const diffMinutes = Math.floor((now - notifTime) / (1000 * 60));
    
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    return `${Math.floor(diffMinutes / 1440)}d ago`;
  };

  return (
    <div className="card p-4 md:p-6 lg:p-8">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
          Notifications
        </h2>
        <div className="w-6 h-6 bg-error rounded-full flex items-center justify-center">
          <span className="text-xs font-bold text-white">{notifications?.length}</span>
        </div>
      </div>
      <div className="space-y-3 md:space-y-4">
        {displayNotifications?.map((notification) => (
          <div 
            key={notification?.id} 
            className="p-4 rounded-xl border border-border bg-card hover:bg-muted transition-smooth cursor-pointer"
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 mt-1 ${getNotificationColor(notification?.type)}`}>
                <Icon name={getNotificationIcon(notification?.type)} size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm md:text-base text-foreground mb-1">
                  {notification?.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                  {notification?.message}
                </p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Icon name="Clock" size={12} />
                  <span>{getTimeAgo(notification?.timestamp)}</span>
                </div>
              </div>
              {!notification?.read && (
                <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2" />
              )}
            </div>
          </div>
        ))}
      </div>
      {notifications?.length > 3 && (
        <Button
          variant="ghost"
          fullWidth
          iconName={showAll ? 'ChevronUp' : 'ChevronDown'}
          iconPosition="right"
          onClick={() => setShowAll(!showAll)}
          className="mt-4"
        >
          {showAll ? 'Show Less' : `View ${notifications?.length - 3} More`}
        </Button>
      )}
    </div>
  );
};

export default NotificationPanel;