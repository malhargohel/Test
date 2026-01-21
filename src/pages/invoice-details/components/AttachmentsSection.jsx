import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const AttachmentsSection = ({ attachments }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const getFileIcon = (type) => {
    const icons = {
      'image': 'Image',
      'pdf': 'FileText',
      'document': 'File',
      'spreadsheet': 'FileSpreadsheet'
    };
    return icons?.[type] || 'File';
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024)?.toFixed(1) + ' KB';
    return (bytes / (1024 * 1024))?.toFixed(1) + ' MB';
  };

  return (
    <>
      <div className="card">
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground">
            Attachments
          </h2>
          <span className="text-xs md:text-sm text-muted-foreground caption">
            {attachments?.length} {attachments?.length === 1 ? 'file' : 'files'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {attachments?.map((file) => (
            <div 
              key={file?.id}
              className="group border border-border rounded-xl overflow-hidden hover:shadow-md transition-smooth"
            >
              {file?.type === 'image' ? (
                <div 
                  className="aspect-[4/3] overflow-hidden bg-muted cursor-pointer"
                  onClick={() => setSelectedImage(file)}
                >
                  <Image 
                    src={file?.url} 
                    alt={file?.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                  <Icon name={getFileIcon(file?.type)} size={48} className="text-muted-foreground" />
                </div>
              )}

              <div className="p-3 md:p-4 space-y-2">
                <p className="text-sm md:text-base font-medium text-foreground line-clamp-1">
                  {file?.name}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs md:text-sm text-muted-foreground caption">
                    {formatFileSize(file?.size)}
                  </span>
                  <div className="flex items-center gap-2">
                    {file?.type === 'image' && (
                      <button
                        onClick={() => setSelectedImage(file)}
                        className="p-1.5 rounded-lg hover:bg-muted transition-smooth"
                        aria-label="View image"
                      >
                        <Icon name="Eye" size={16} />
                      </button>
                    )}
                    <button
                      onClick={() => window.open(file?.url, '_blank')}
                      className="p-1.5 rounded-lg hover:bg-muted transition-smooth"
                      aria-label="Download file"
                    >
                      <Icon name="Download" size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-background/95 z-1100 flex items-center justify-center p-4 md:p-6"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-6xl w-full max-h-[90vh]">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 p-2 rounded-lg bg-card hover:bg-muted transition-smooth"
              aria-label="Close preview"
            >
              <Icon name="X" size={24} />
            </button>
            <div className="bg-card rounded-xl overflow-hidden">
              <Image 
                src={selectedImage?.url} 
                alt={selectedImage?.alt}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              <div className="p-4 md:p-6 border-t border-border">
                <p className="text-base md:text-lg font-medium text-foreground mb-2">
                  {selectedImage?.name}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground caption">
                    {formatFileSize(selectedImage?.size)}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Download"
                    onClick={() => window.open(selectedImage?.url, '_blank')}
                  >
                    Download
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AttachmentsSection;