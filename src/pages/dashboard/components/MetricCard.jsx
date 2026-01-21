import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricCard = ({ title, value, change, changeType, icon, iconColor, trend }) => {
  const getChangeColor = () => {
    if (changeType === 'positive') return 'text-success';
    if (changeType === 'negative') return 'text-error';
    return 'text-muted-foreground';
  };

  const getTrendIcon = () => {
    if (trend === 'up') return 'TrendingUp';
    if (trend === 'down') return 'TrendingDown';
    return 'Minus';
  };

  return (
    <div className="card p-4 md:p-6 lg:p-8">
      <div className="flex items-start justify-between mb-4 md:mb-6">
        <div className="flex-1">
          <p className="text-sm md:text-base text-muted-foreground mb-2">{title}</p>
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground data-text">
            {value}
          </h3>
        </div>
        <div 
          className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${iconColor}15` }}
        >
          <Icon name={icon} size={24} color={iconColor} />
        </div>
      </div>
      
      {change && (
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1 ${getChangeColor()}`}>
            <Icon name={getTrendIcon()} size={16} />
            <span className="text-sm md:text-base font-medium">{change}</span>
          </div>
          <span className="text-xs md:text-sm text-muted-foreground">vs last month</span>
        </div>
      )}
    </div>
  );
};

export default MetricCard;