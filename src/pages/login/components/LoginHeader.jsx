import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <header className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4 md:py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Receipt" size={20} color="var(--color-primary-foreground)" className="md:w-6 md:h-6" />
            </div>
            <span className="text-lg md:text-xl font-heading font-semibold text-foreground">
              ExpenseBook Pro
            </span>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <Icon name="Shield" size={18} color="var(--color-success)" className="md:w-5 md:h-5" />
            <span className="text-xs md:text-sm text-muted-foreground hidden sm:inline">
              Secure Login
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default LoginHeader;