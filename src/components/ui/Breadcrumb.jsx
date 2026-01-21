import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = () => {
  const location = useLocation();
  
  const routeMap = {
    '/dashboard': 'Dashboard',
    '/invoice-list': 'Invoices',
    '/create-invoice': 'Create Invoice',
    '/invoice-details': 'Invoice Details',
    '/user-profile': 'Profile',
  };

  const pathSegments = location?.pathname?.split('/')?.filter(Boolean);
  
  const breadcrumbs = pathSegments?.map((segment, index) => {
    const path = `/${pathSegments?.slice(0, index + 1)?.join('/')}`;
    return {
      label: routeMap?.[path] || segment?.charAt(0)?.toUpperCase() + segment?.slice(1),
      path: path,
      isLast: index === pathSegments?.length - 1,
    };
  });

  if (breadcrumbs?.length === 0 || location?.pathname === '/dashboard') {
    return null;
  }

  return (
    <nav className="flex items-center gap-2 py-4 text-sm" aria-label="Breadcrumb">
      <Link
        to="/dashboard"
        className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-smooth"
      >
        <Icon name="Home" size={16} />
        <span>Home</span>
      </Link>
      {breadcrumbs?.map((crumb, index) => (
        <React.Fragment key={crumb?.path}>
          <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
          {crumb?.isLast ? (
            <span className="font-medium text-foreground">{crumb?.label}</span>
          ) : (
            <Link
              to={crumb?.path}
              className="text-muted-foreground hover:text-foreground transition-smooth"
            >
              {crumb?.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumb;