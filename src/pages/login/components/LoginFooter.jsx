import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginFooter = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = [
    { label: 'Help Center', icon: 'HelpCircle' },
    { label: 'Contact Support', icon: 'Mail' },
    { label: 'Privacy Policy', icon: 'FileText' }
  ];

  return (
    <footer className="bg-card border-t border-border py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {footerLinks?.map((link, index) => (
              <button
                key={index}
                className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground hover:text-foreground transition-smooth"
              >
                <Icon name={link?.icon} size={16} />
                <span>{link?.label}</span>
              </button>
            ))}
          </div>
          <p className="text-xs md:text-sm text-muted-foreground text-center md:text-right">
            &copy; {currentYear} ExpenseBook Pro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default LoginFooter;