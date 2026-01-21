import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ApprovalDialog = ({ isOpen, onClose, action, onSubmit }) => {
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async () => {
    if (action === 'reject' && !comment?.trim()) {
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    onSubmit(comment);
    setIsSubmitting(false);
    setComment('');
    onClose();
  };

  const getDialogConfig = () => {
    const configs = {
      approve: {
        title: 'Approve Invoice',
        description: 'Are you sure you want to approve this invoice? This action will move the invoice to the approved status.',
        icon: 'CheckCircle2',
        iconColor: 'text-success',
        confirmText: 'Approve Invoice',
        confirmVariant: 'success'
      },
      reject: {
        title: 'Reject Invoice',
        description: 'Please provide a reason for rejecting this invoice. This will be visible to the submitter.',
        icon: 'XCircle',
        iconColor: 'text-error',
        confirmText: 'Reject Invoice',
        confirmVariant: 'destructive'
      }
    };
    return configs?.[action] || configs?.approve;
  };

  const config = getDialogConfig();

  return (
    <div className="fixed inset-0 bg-background/80 z-1100 flex items-center justify-center p-4">
      <div 
        className="fixed inset-0" 
        onClick={onClose}
      />
      <div className="modal relative z-1110 w-full">
        <div className="p-6 md:p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-${config?.iconColor?.split('-')?.[1]}/10 flex-shrink-0`}>
              <Icon name={config?.icon} size={24} className={config?.iconColor} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-2">
                {config?.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground">
                {config?.description}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-muted transition-smooth"
              aria-label="Close dialog"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          <div className="space-y-4 mb-6">
            <Input
              label={action === 'reject' ? 'Rejection Reason (Required)' : 'Comment (Optional)'}
              type="text"
              placeholder={action === 'reject' ? 'Enter reason for rejection...' : 'Add a comment...'}
              value={comment}
              onChange={(e) => setComment(e?.target?.value)}
              required={action === 'reject'}
              error={action === 'reject' && !comment?.trim() ? 'Rejection reason is required' : ''}
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-3 justify-end">
            <Button
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              variant={config?.confirmVariant}
              onClick={handleSubmit}
              loading={isSubmitting}
              disabled={action === 'reject' && !comment?.trim()}
            >
              {config?.confirmText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApprovalDialog;