import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BulkActionsBar = ({ 
  selectedCount, 
  onApprove, 
  onReject, 
  onExport, 
  onDelete,
  onClearSelection 
}) => {
  const [showConfirmDialog, setShowConfirmDialog] = React.useState(null);

  const handleAction = (action) => {
    if (action === 'delete') {
      setShowConfirmDialog('delete');
    } else if (action === 'approve') {
      setShowConfirmDialog('approve');
    } else if (action === 'reject') {
      setShowConfirmDialog('reject');
    } else if (action === 'export') {
      onExport();
    }
  };

  const confirmAction = () => {
    if (showConfirmDialog === 'delete') {
      onDelete();
    } else if (showConfirmDialog === 'approve') {
      onApprove();
    } else if (showConfirmDialog === 'reject') {
      onReject();
    }
    setShowConfirmDialog(null);
  };

  if (selectedCount === 0) return null;

  return (
    <>
      <div className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 z-1000">
        <div className="card p-4 shadow-xl max-w-2xl md:ml-auto">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="flex items-center gap-3 flex-1">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name="CheckSquare" size={20} color="var(--color-primary-foreground)" />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  {selectedCount} invoice{selectedCount !== 1 ? 's' : ''} selected
                </p>
                <button
                  onClick={onClearSelection}
                  className="text-sm text-primary hover:underline"
                >
                  Clear selection
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleAction('approve')}
                iconName="CheckCircle"
                className="flex-1 md:flex-none"
              >
                Approve
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleAction('reject')}
                iconName="XCircle"
                className="flex-1 md:flex-none"
              >
                Reject
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleAction('export')}
                iconName="Download"
                className="flex-1 md:flex-none"
              >
                Export
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleAction('delete')}
                iconName="Trash2"
                className="flex-1 md:flex-none"
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>

      {showConfirmDialog && (
        <>
          <div 
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-1100"
            onClick={() => setShowConfirmDialog(null)}
          />
          <div className="fixed inset-0 flex items-center justify-center z-1110 p-4">
            <div className="modal w-full max-w-md">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    showConfirmDialog === 'delete' ? 'bg-error/10' : 'bg-warning/10'
                  }`}>
                    <Icon 
                      name={showConfirmDialog === 'delete' ? 'AlertTriangle' : 'AlertCircle'} 
                      size={24} 
                      color={showConfirmDialog === 'delete' ? 'var(--color-error)' : 'var(--color-warning)'}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {showConfirmDialog === 'delete' && 'Delete Invoices'}
                      {showConfirmDialog === 'approve' && 'Approve Invoices'}
                      {showConfirmDialog === 'reject' && 'Reject Invoices'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {showConfirmDialog === 'delete' && 
                        `Are you sure you want to delete ${selectedCount} invoice${selectedCount !== 1 ? 's' : ''}? This action cannot be undone.`
                      }
                      {showConfirmDialog === 'approve' && 
                        `Are you sure you want to approve ${selectedCount} invoice${selectedCount !== 1 ? 's' : ''}? This will move them to the approved stage.`
                      }
                      {showConfirmDialog === 'reject' && 
                        `Are you sure you want to reject ${selectedCount} invoice${selectedCount !== 1 ? 's' : ''}? This will require resubmission.`
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 justify-end">
                  <Button
                    variant="outline"
                    onClick={() => setShowConfirmDialog(null)}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant={showConfirmDialog === 'delete' ? 'destructive' : 'default'}
                    onClick={confirmAction}
                  >
                    {showConfirmDialog === 'delete' && 'Delete'}
                    {showConfirmDialog === 'approve' && 'Approve'}
                    {showConfirmDialog === 'reject' && 'Reject'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default BulkActionsBar;