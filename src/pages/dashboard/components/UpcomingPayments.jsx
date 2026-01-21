import React from 'react';
import Icon from '../../../components/AppIcon';

const UpcomingPayments = ({ payments }) => {
  const getPriorityColor = (priority) => {
    const colors = {
      'High': 'bg-error/10 text-error border-error/20',
      'Medium': 'bg-warning/10 text-warning border-warning/20',
      'Low': 'bg-success/10 text-success border-success/20'
    };
    return colors?.[priority] || 'bg-muted text-muted-foreground border-border';
  };

  const getDaysUntilColor = (days) => {
    if (days <= 3) return 'text-error';
    if (days <= 7) return 'text-warning';
    return 'text-muted-foreground';
  };

  return (
    <div className="card p-4 md:p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-warning/10 flex items-center justify-center flex-shrink-0">
          <Icon name="Calendar" size={20} color="var(--color-warning)" />
        </div>
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground">
          Upcoming Payments
        </h2>
      </div>
      <div className="space-y-3 md:space-y-4">
        {payments?.map((payment) => (
          <div 
            key={payment?.id} 
            className={`p-4 rounded-xl border-2 transition-smooth hover:shadow-md ${getPriorityColor(payment?.priority)}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-base md:text-lg text-foreground mb-1 truncate">
                  {payment?.vendor}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Invoice: <span className="data-text">{payment?.invoiceNumber}</span>
                </p>
              </div>
              <span className={`text-sm md:text-base font-medium whitespace-nowrap ml-2 ${getDaysUntilColor(payment?.daysUntil)}`}>
                {payment?.daysUntil} days
              </span>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-current/10">
              <div>
                <p className="text-xs md:text-sm text-muted-foreground mb-1">Amount Due</p>
                <p className="text-lg md:text-xl font-bold text-foreground data-text">{payment?.amount}</p>
              </div>
              <div className="text-right">
                <p className="text-xs md:text-sm text-muted-foreground mb-1">Due Date</p>
                <p className="text-sm md:text-base font-medium text-foreground">{payment?.dueDate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingPayments;