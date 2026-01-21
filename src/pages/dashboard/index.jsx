import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MobileNavigation from '../../components/ui/MobileNavigation';
import MetricCard from './components/MetricCard';
import RecentInvoicesTable from './components/RecentInvoicesTable';
import UpcomingPayments from './components/UpcomingPayments';
import BudgetAlerts from './components/BudgetAlerts';
import ExpenseChart from './components/ExpenseChart';
import CategoryBreakdown from './components/CategoryBreakdown';
import QuickActions from './components/QuickActions';
import NotificationPanel from './components/NotificationPanel';

const Dashboard = () => {
  const navigate = useNavigate();

  const metricsData = [
    {
      title: "Pending Invoices",
      value: "24",
      change: "+12.5%",
      changeType: "positive",
      trend: "up",
      icon: "Clock",
      iconColor: "var(--color-warning)"
    },
    {
      title: "Approved Amount",
      value: "$45,280",
      change: "+8.2%",
      changeType: "positive",
      trend: "up",
      icon: "CheckCircle",
      iconColor: "var(--color-success)"
    },
    {
      title: "Rejected Items",
      value: "3",
      change: "-25%",
      changeType: "positive",
      trend: "down",
      icon: "XCircle",
      iconColor: "var(--color-error)"
    },
    {
      title: "Monthly Total",
      value: "$128,450",
      change: "+15.3%",
      changeType: "positive",
      trend: "up",
      icon: "DollarSign",
      iconColor: "var(--color-primary)"
    }
  ];

  const recentInvoices = [
    {
      id: "INV-2026-001",
      invoiceNumber: "INV-2026-001",
      vendor: "Acme Corporation",
      amount: "$2,450.00",
      status: "Approved",
      date: "01/02/2026"
    },
    {
      id: "INV-2026-002",
      invoiceNumber: "INV-2026-002",
      vendor: "Tech Solutions Inc",
      amount: "$5,890.00",
      status: "Pending",
      date: "01/02/2026"
    },
    {
      id: "INV-2026-003",
      invoiceNumber: "INV-2026-003",
      vendor: "Global Supplies Ltd",
      amount: "$1,250.00",
      status: "Approved",
      date: "01/01/2026"
    },
    {
      id: "INV-2026-004",
      invoiceNumber: "INV-2026-004",
      vendor: "Office Depot",
      amount: "$890.00",
      status: "Rejected",
      date: "01/01/2026"
    },
    {
      id: "INV-2026-005",
      invoiceNumber: "INV-2026-005",
      vendor: "Cloud Services Pro",
      amount: "$3,200.00",
      status: "Pending",
      date: "12/31/2025"
    }
  ];

  const upcomingPayments = [
    {
      id: 1,
      vendor: "Acme Corporation",
      invoiceNumber: "INV-2026-001",
      amount: "$2,450.00",
      dueDate: "01/05/2026",
      daysUntil: 2,
      priority: "High"
    },
    {
      id: 2,
      vendor: "Tech Solutions Inc",
      invoiceNumber: "INV-2025-998",
      amount: "$8,900.00",
      dueDate: "01/08/2026",
      daysUntil: 5,
      priority: "Medium"
    },
    {
      id: 3,
      vendor: "Global Supplies Ltd",
      invoiceNumber: "INV-2025-995",
      amount: "$1,250.00",
      dueDate: "01/15/2026",
      daysUntil: 12,
      priority: "Low"
    }
  ];

  const budgetAlerts = [
    {
      id: 1,
      category: "Office Supplies",
      message: "You have exceeded 90% of your monthly budget allocation for office supplies.",
      percentage: 92,
      spent: "$9,200",
      total: "$10,000",
      type: "critical"
    },
    {
      id: 2,
      category: "Travel & Entertainment",
      message: "Approaching budget limit. Consider reviewing upcoming travel expenses.",
      percentage: 78,
      spent: "$15,600",
      total: "$20,000",
      type: "warning"
    },
    {
      id: 3,
      category: "Software Subscriptions",
      message: "Budget utilization is on track for this month.",
      percentage: 45,
      spent: "$6,750",
      total: "$15,000",
      type: "info"
    }
  ];

  const monthlyExpenseData = [
    { month: "Jul", amount: 85000 },
    { month: "Aug", amount: 92000 },
    { month: "Sep", amount: 78000 },
    { month: "Oct", amount: 105000 },
    { month: "Nov", amount: 118000 },
    { month: "Dec", amount: 128450 }
  ];

  const categoryData = [
    { name: "Travel", value: 35000, percentage: 27 },
    { name: "Office Supplies", value: 28000, percentage: 22 },
    { name: "Software", value: 25000, percentage: 19 },
    { name: "Utilities", value: 22000, percentage: 17 },
    { name: "Other", value: 18450, percentage: 15 }
  ];

  const notifications = [
    {
      id: 1,
      type: "approval",
      title: "Invoice Approved",
      message: "Your invoice INV-2026-001 for $2,450.00 has been approved by the finance team.",
      timestamp: new Date("2026-01-03T10:15:00"),
      read: false
    },
    {
      id: 2,
      type: "reminder",
      title: "Payment Due Soon",
      message: "Invoice INV-2026-001 payment is due in 2 days. Please ensure funds are available.",
      timestamp: new Date("2026-01-03T09:30:00"),
      read: false
    },
    {
      id: 3,
      type: "rejection",
      title: "Invoice Rejected",
      message: "Invoice INV-2026-004 was rejected. Reason: Missing receipt attachment. Please resubmit with required documents.",
      timestamp: new Date("2026-01-03T08:45:00"),
      read: true
    },
    {
      id: 4,
      type: "update",
      title: "System Update",
      message: "New expense categories have been added to the system. Please review and update your invoice submissions accordingly.",
      timestamp: new Date("2026-01-02T16:20:00"),
      read: true
    },
    {
      id: 5,
      type: "approval",
      title: "Bulk Approval Complete",
      message: "5 invoices totaling $12,890.00 have been approved in bulk processing.",
      timestamp: new Date("2026-01-02T14:10:00"),
      read: true
    }
  ];

  const handleViewInvoiceDetails = (invoiceId) => {
    navigate('/invoice-details', { state: { invoiceId } });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Breadcrumb />
          
          <div className="mb-6 md:mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-foreground mb-2">
              Dashboard
            </h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Welcome back! Here's an overview of your expense management activities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
            {metricsData?.map((metric, index) => (
              <MetricCard key={index} {...metric} />
            ))}
          </div>

          <div className="mb-6 md:mb-8">
            <QuickActions />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
            <div className="lg:col-span-2">
              <RecentInvoicesTable 
                invoices={recentInvoices} 
                onViewDetails={handleViewInvoiceDetails}
              />
            </div>
            <div className="space-y-4 md:space-y-6">
              <UpcomingPayments payments={upcomingPayments} />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
            <ExpenseChart 
              data={monthlyExpenseData} 
              title="Monthly Expense Trends"
            />
            <CategoryBreakdown data={categoryData} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="lg:col-span-2">
              <BudgetAlerts alerts={budgetAlerts} />
            </div>
            <div>
              <NotificationPanel notifications={notifications} />
            </div>
          </div>
        </div>
      </main>
      <MobileNavigation />
    </div>
  );
};

export default Dashboard;