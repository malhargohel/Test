import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const MobileNavigation = () => {
  const location = useLocation();

  const navigationItems = [
    { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Invoices', path: '/invoice-list', icon: 'FileText' },
    { label: 'Create', path: '/create-invoice', icon: 'FilePlus' },
    { label: 'Profile', path: '/user-profile', icon: 'User' },
  ];

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-1000">
      <div className="flex items-center justify-around h-16">
        {navigationItems?.map((item) => (
          <Link
            key={item?.path}
            to={item?.path}
            className={`
              flex flex-col items-center justify-center gap-1 px-3 py-2 min-w-touch
              transition-smooth
              ${isActivePath(item?.path)
                ? 'text-primary' :'text-muted-foreground'
              }
            `}
          >
            <Icon 
              name={item?.icon} 
              size={22} 
              color={isActivePath(item?.path) ? 'var(--color-primary)' : 'currentColor'}
            />
            <span className="text-xs font-medium caption">{item?.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default MobileNavigation;