import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const VendorInformation = ({ vendor }) => {
  return (
    <div className="card">
      <h2 className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-foreground mb-4 md:mb-6">
        Vendor Information
      </h2>
      <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-xl overflow-hidden bg-muted">
            <Image 
              src={vendor?.logo} 
              alt={vendor?.logoAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div className="space-y-3 md:space-y-4">
            <div>
              <p className="text-xs md:text-sm text-muted-foreground caption mb-1">Vendor Name</p>
              <p className="text-sm md:text-base lg:text-lg font-medium text-foreground">
                {vendor?.name}
              </p>
            </div>

            <div>
              <p className="text-xs md:text-sm text-muted-foreground caption mb-1">Contact Person</p>
              <p className="text-sm md:text-base lg:text-lg font-medium text-foreground">
                {vendor?.contactPerson}
              </p>
            </div>

            <div>
              <p className="text-xs md:text-sm text-muted-foreground caption mb-1">Email</p>
              <a 
                href={`mailto:${vendor?.email}`}
                className="text-sm md:text-base lg:text-lg font-medium text-primary hover:underline inline-flex items-center gap-2"
              >
                <Icon name="Mail" size={16} />
                {vendor?.email}
              </a>
            </div>
          </div>

          <div className="space-y-3 md:space-y-4">
            <div>
              <p className="text-xs md:text-sm text-muted-foreground caption mb-1">Phone</p>
              <a 
                href={`tel:${vendor?.phone}`}
                className="text-sm md:text-base lg:text-lg font-medium text-primary hover:underline inline-flex items-center gap-2"
              >
                <Icon name="Phone" size={16} />
                {vendor?.phone}
              </a>
            </div>

            <div>
              <p className="text-xs md:text-sm text-muted-foreground caption mb-1">Tax ID</p>
              <p className="text-sm md:text-base lg:text-lg font-medium text-foreground data-text">
                {vendor?.taxId}
              </p>
            </div>

            <div>
              <p className="text-xs md:text-sm text-muted-foreground caption mb-1">Address</p>
              <p className="text-sm md:text-base text-foreground">
                {vendor?.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorInformation;