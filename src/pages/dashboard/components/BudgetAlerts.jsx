import React from 'react';
import Icon from '../../../components/AppIcon';

const BudgetAlerts = ({ alerts }) => {
  const getAlertIcon = (type) => {
    const icons = {
      'warning': 'AlertTriangle',
      'info': 'Info',
      'critical': 'AlertCircle'
    };
    return icons?.[type] || 'Bell';
  };

  const getAlertColor = (type) => {
    const colors = {
      'warning': 'bg-warning/10 text-warning border-warning/20',
      'info': 'bg-primary/10 text-primary border-primary/20',
      'critical': 'bg-error/10 text-error border-error/20'
    };
    return colors?.[type] || 'bg-muted text-muted-foreground border-border';
  };

  return (
    <div className="card p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-error/10 flex items-center justify-center flex-shrink-0">
          <Icon name="AlertCircle" size={20} color="var(--color-error)" />
        </div>
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
          Budget Alerts
        </h2>
      </div>
      <div className="space-y-3 md:space-y-4">
        {alerts?.map((alert) => (
          <div 
            key={alert?.id} 
            className={`p-4 rounded-xl border-2 transition-smooth ${getAlertColor(alert?.type)}`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <Icon name={getAlertIcon(alert?.type)} size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-base md:text-lg mb-2">{alert?.category}</h3>
                <p className="text-sm md:text-base mb-3">{alert?.message}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Budget Used</span>
                    <span className="font-medium">{alert?.percentage}%</span>
                  </div>
                  <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-current transition-all duration-500"
                      style={{ width: `${alert?.percentage}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs md:text-sm">
                    <span className="data-text">{alert?.spent}</span>
                    <span className="text-muted-foreground">of {alert?.total}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BudgetAlerts;