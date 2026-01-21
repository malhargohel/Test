import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';


const ProfileHeader = ({ userData, onImageUpload, isEditingImage }) => {
  return (
    <div className="bg-card rounded-xl p-6 md:p-8 shadow-md">
      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
        <div className="relative">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-primary/20">
            <Image
              src={userData?.profileImage}
              alt={userData?.profileImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <button
            onClick={onImageUpload}
            disabled={isEditingImage}
            className="absolute bottom-0 right-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg hover:bg-primary/90 transition-smooth disabled:opacity-50"
            aria-label="Upload profile picture"
          >
            <Icon name="Camera" size={20} />
          </button>
        </div>

        <div className="flex-1 w-full lg:w-auto">
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-2">
            {userData?.name}
          </h1>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm md:text-base text-muted-foreground">
            <div className="flex items-center gap-2">
              <Icon name="Mail" size={16} />
              <span>{userData?.email}</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-muted-foreground rounded-full" />
            <div className="flex items-center gap-2">
              <Icon name="Briefcase" size={16} />
              <span>{userData?.department}</span>
            </div>
            <div className="hidden sm:block w-1 h-1 bg-muted-foreground rounded-full" />
            <div className="flex items-center gap-2">
              <Icon name="Shield" size={16} />
              <span>{userData?.role}</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-success/10 text-success rounded-lg text-sm font-medium">
              <Icon name="CheckCircle" size={14} />
              Active Account
            </span>
            <span className="text-xs text-muted-foreground">
              Member since {userData?.memberSince}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;