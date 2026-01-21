import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ApprovalTimeline = ({ timeline }) => {
  const getStatusIcon = (status) => {
    const icons = {
      'Submitted': 'Send',
      'Under Review': 'Eye',
      'Approved': 'CheckCircle2',
      'Rejected': 'XCircle',
      'Paid': 'DollarSign',
      'Comment': 'MessageSquare'
    };
    return icons?.[status] || 'Circle';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Submitted': 'bg-primary/10 text-primary',
      'Under Review': 'bg-warning/10 text-warning',
      'Approved': 'bg-success/10 text-success',
      'Rejected': 'bg-error/10 text-error',
      'Paid': 'bg-primary/10 text-primary',
      'Comment': 'bg-muted text-muted-foreground'
    };
    return colors?.[status] || 'bg-muted text-muted-foreground';
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="card">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground mb-4 md:mb-6">
        Approval History
      </h2>
      <div className="space-y-4 md:space-y-6">
        {timeline?.map((event, index) => (
          <div key={event?.id} className="flex gap-3 md:gap-4">
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center flex-shrink-0 ${getStatusColor(event?.status)}`}>
                <Icon name={getStatusIcon(event?.status)} size={20} />
              </div>
              {index < timeline?.length - 1 && (
                <div className="w-0.5 flex-1 bg-border mt-2" />
              )}
            </div>

            <div className="flex-1 pb-4 md:pb-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2 md:mb-3">
                <div className="flex items-center gap-2 md:gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden bg-muted flex-shrink-0">
                    <Image 
                      src={event?.userAvatar} 
                      alt={event?.userAvatarAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm md:text-base font-medium text-foreground">
                      {event?.userName}
                    </p>
                    <p className="text-xs md:text-sm text-muted-foreground caption">
                      {event?.userRole}
                    </p>
                  </div>
                </div>
                <span className="text-xs md:text-sm text-muted-foreground caption whitespace-nowrap">
                  {formatTimestamp(event?.timestamp)}
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-sm md:text-base font-medium text-foreground">
                  {event?.action}
                </p>
                {event?.comment && (
                  <div className="bg-muted rounded-lg p-3 md:p-4">
                    <p className="text-sm md:text-base text-foreground">
                      {event?.comment}
                    </p>
                  </div>
                )}
                {event?.attachments && event?.attachments?.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {event?.attachments?.map((file, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-lg text-xs md:text-sm"
                      >
                        <Icon name="Paperclip" size={14} />
                        <span className="text-foreground">{file}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApprovalTimeline;