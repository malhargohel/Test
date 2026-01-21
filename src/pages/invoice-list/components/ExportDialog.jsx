import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ExportDialog = ({ isOpen, onClose, onExport }) => {
  const [exportFormat, setExportFormat] = React.useState('pdf');
  const [selectedFields, setSelectedFields] = React.useState({
    invoiceNumber: true,
    vendor: true,
    amount: true,
    status: true,
    submissionDate: true,
    approvalStage: true,
    category: true,
    paymentTerms: false,
    dueDate: false,
    description: false
  });

  const handleFieldToggle = (field) => {
    setSelectedFields(prev => ({
      ...prev,
      [field]: !prev?.[field]
    }));
  };

  const handleExport = () => {
    const fieldsToExport = Object.keys(selectedFields)?.filter(key => selectedFields?.[key]);
    onExport(exportFormat, fieldsToExport);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-1100"
        onClick={onClose}
      />
      <div className="fixed inset-0 flex items-center justify-center z-1110 p-4">
        <div className="modal w-full max-w-lg">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">Export Invoices</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-muted rounded-lg transition-smooth"
                aria-label="Close dialog"
              >
                <Icon name="X" size={20} />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Export Format
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setExportFormat('pdf')}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-smooth ${
                      exportFormat === 'pdf' ?'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                    }`}
                  >
                    <Icon name="FileText" size={24} color={exportFormat === 'pdf' ? 'var(--color-primary)' : 'currentColor'} />
                    <div className="text-left">
                      <p className="font-medium text-foreground">PDF</p>
                      <p className="text-xs text-muted-foreground">Portable Document</p>
                    </div>
                  </button>
                  <button
                    onClick={() => setExportFormat('excel')}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-smooth ${
                      exportFormat === 'excel' ?'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                    }`}
                  >
                    <Icon name="FileSpreadsheet" size={24} color={exportFormat === 'excel' ? 'var(--color-primary)' : 'currentColor'} />
                    <div className="text-left">
                      <p className="font-medium text-foreground">Excel</p>
                      <p className="text-xs text-muted-foreground">Spreadsheet</p>
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Select Fields to Export
                </label>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {Object.keys(selectedFields)?.map((field) => (
                    <Checkbox
                      key={field}
                      label={field?.replace(/([A-Z])/g, ' $1')?.replace(/^./, str => str?.toUpperCase())}
                      checked={selectedFields?.[field]}
                      onChange={() => handleFieldToggle(field)}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  onClick={onClose}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  onClick={handleExport}
                  iconName="Download"
                  className="flex-1"
                >
                  Export
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExportDialog;