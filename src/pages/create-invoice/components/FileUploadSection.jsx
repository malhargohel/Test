import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const FileUploadSection = ({ attachments, handleFileUpload, removeAttachment, errors }) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFileUpload(e?.dataTransfer?.files);
    }
  };

  const handleFileInput = (e) => {
    if (e?.target?.files && e?.target?.files?.[0]) {
      handleFileUpload(e?.target?.files);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes?.[i];
  };

  const getFileIcon = (type) => {
    if (type?.startsWith('image/')) return 'Image';
    if (type === 'application/pdf') return 'FileText';
    if (type?.includes('spreadsheet') || type?.includes('excel')) return 'FileSpreadsheet';
    if (type?.includes('document') || type?.includes('word')) return 'FileText';
    return 'File';
  };

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
          <Icon name="Paperclip" size={20} color="var(--color-warning)" />
        </div>
        <h2 className="text-xl font-semibold text-foreground">Attachments</h2>
      </div>
      <div
        className={`
          relative border-2 border-dashed rounded-xl p-6 md:p-8 lg:p-12 text-center
          transition-smooth
          ${dragActive 
            ? 'border-primary bg-primary/5' :'border-border bg-muted hover:border-primary/50'
          }
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          multiple
          accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
          onChange={handleFileInput}
        />
        
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="Upload" size={32} color="var(--color-primary)" />
          </div>
          
          <div>
            <p className="text-base md:text-lg font-medium text-foreground mb-2">
              Drop files here or click to upload
            </p>
            <p className="text-sm text-muted-foreground">
              Supports: Images, PDF, Word, Excel (Max 10MB per file)
            </p>
          </div>

          <Button
            variant="outline"
            iconName="FolderOpen"
            iconPosition="left"
            onClick={() => document.getElementById('file-upload')?.click()}
          >
            Browse Files
          </Button>
        </div>
      </div>
      {errors?.attachments && (
        <p className="mt-2 text-sm text-destructive">{errors?.attachments}</p>
      )}
      {attachments?.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-medium text-muted-foreground caption">
            Uploaded Files ({attachments?.length})
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {attachments?.map((file) => (
              <div
                key={file?.id}
                className="flex items-center gap-3 p-3 md:p-4 bg-card rounded-lg border border-border hover:border-primary/50 transition-smooth"
              >
                {file?.preview ? (
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={file?.preview}
                      alt={`Preview of uploaded receipt showing ${file?.name}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={getFileIcon(file?.type)} size={24} color="var(--color-muted-foreground)" />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {file?.name}
                  </p>
                  <p className="text-xs text-muted-foreground caption">
                    {formatFileSize(file?.size)}
                  </p>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  onClick={() => removeAttachment(file?.id)}
                  className="flex-shrink-0"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUploadSection;