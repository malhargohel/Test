import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumb';
import MobileNavigation from '../../components/ui/MobileNavigation';
import ProfileHeader from './components/ProfileHeader';
import PersonalInfoForm from './components/PersonalInfoForm';
import SecuritySettings from './components/SecuritySettings';
import NotificationPreferences from './components/NotificationPreferences';
import SystemPreferences from './components/SystemPreferences';
import IntegrationSettings from './components/IntegrationSettings';
import ActivityLog from './components/ActivityLog';

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [isEditingImage, setIsEditingImage] = useState(false);
  const [isSavingPersonal, setIsSavingPersonal] = useState(false);
  const [isSavingPassword, setIsSavingPassword] = useState(false);
  const [isSavingNotifications, setIsSavingNotifications] = useState(false);
  const [isSavingPreferences, setIsSavingPreferences] = useState(false);
  const [isLoadingActivities, setIsLoadingActivities] = useState(false);

  const userData = {
    name: "John Doe",
    email: "john.doe@company.com",
    department: "Finance",
    role: "Senior Accountant",
    memberSince: "January 2024",
    profileImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1cf01c511-1763293461836.png",
    profileImageAlt: "Professional headshot of John Doe, a man with short brown hair wearing a navy blue suit and white shirt, smiling confidently against a neutral gray background"
  };

  const [personalFormData, setPersonalFormData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@company.com",
    phone: "+1 (555) 123-4567",
    department: "Finance",
    jobTitle: "Senior Accountant",
    employeeId: "EMP-2024-001"
  });

  const [personalErrors, setPersonalErrors] = useState({});

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [passwordErrors, setPasswordErrors] = useState({});

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  const activeSessions = [
  {
    id: 1,
    device: "Chrome on Windows",
    deviceIcon: "Monitor",
    location: "New York, USA",
    lastActive: "Active now",
    isCurrent: true
  },
  {
    id: 2,
    device: "Safari on iPhone 15",
    deviceIcon: "Smartphone",
    location: "New York, USA",
    lastActive: "2 hours ago",
    isCurrent: false
  },
  {
    id: 3,
    device: "Firefox on MacBook Pro",
    deviceIcon: "Laptop",
    location: "Boston, USA",
    lastActive: "Yesterday",
    isCurrent: false
  }];


  const [notificationPreferences, setNotificationPreferences] = useState({
    invoiceCreated: true,
    invoiceApproved: true,
    invoiceRejected: true,
    invoicePayment: true,
    systemUpdates: true,
    maintenanceAlerts: true,
    securityAlerts: true,
    emailDigest: true,
    weeklyReport: false,
    marketingEmails: false
  });

  const [systemPreferences, setSystemPreferences] = useState({
    currency: "USD",
    dateFormat: "MM/DD/YYYY",
    language: "en",
    timeZone: "America/New_York",
    dashboardLayout: "default"
  });

  const integrations = [
  {
    id: 1,
    name: "QuickBooks Online",
    description: "Sync invoices and expenses with QuickBooks accounting software",
    icon: "Database",
    connected: true,
    lastSync: "2 hours ago"
  },
  {
    id: 2,
    name: "Xero Accounting",
    description: "Integrate with Xero for seamless financial management",
    icon: "FileText",
    connected: false,
    lastSync: null
  },
  {
    id: 3,
    name: "Slack Notifications",
    description: "Receive invoice updates and alerts in your Slack workspace",
    icon: "MessageSquare",
    connected: true,
    lastSync: "5 minutes ago"
  },
  {
    id: 4,
    name: "Google Drive",
    description: "Automatically backup invoice documents to Google Drive",
    icon: "Cloud",
    connected: false,
    lastSync: null
  }];


  const [activities, setActivities] = useState([
  {
    id: 1,
    type: "login",
    action: "Successful Login",
    details: "You logged in to your account",
    timestamp: "2 hours ago",
    location: "New York, USA",
    device: "Chrome Browser",
    deviceIcon: "Monitor"
  },
  {
    id: 2,
    type: "invoice_create",
    action: "Invoice Created",
    details: "Created invoice #INV-2026-0045 for $2,450.00",
    timestamp: "5 hours ago",
    location: "New York, USA",
    device: "Chrome Browser",
    deviceIcon: "Monitor"
  },
  {
    id: 3,
    type: "profile_update",
    action: "Profile Updated",
    details: "Updated phone number and department information",
    timestamp: "Yesterday",
    location: "New York, USA",
    device: "Safari on iPhone",
    deviceIcon: "Smartphone"
  },
  {
    id: 4,
    type: "password_change",
    action: "Password Changed",
    details: "Successfully updated account password",
    timestamp: "2 days ago",
    location: "New York, USA",
    device: "Chrome Browser",
    deviceIcon: "Monitor"
  },
  {
    id: 5,
    type: "invoice_approve",
    action: "Invoice Approved",
    details: "Invoice #INV-2026-0042 was approved by manager",
    timestamp: "3 days ago",
    location: "New York, USA",
    device: "Chrome Browser",
    deviceIcon: "Monitor"
  },
  {
    id: 6,
    type: "settings_change",
    action: "Settings Modified",
    details: "Changed notification preferences and currency settings",
    timestamp: "4 days ago",
    location: "Boston, USA",
    device: "Firefox on MacBook",
    deviceIcon: "Laptop"
  },
  {
    id: 7,
    type: "login",
    action: "Successful Login",
    details: "You logged in from a new device",
    timestamp: "5 days ago",
    location: "Boston, USA",
    device: "Firefox on MacBook",
    deviceIcon: "Laptop"
  },
  {
    id: 8,
    type: "security",
    action: "Two-Factor Authentication Enabled",
    details: "Enhanced security protection activated for your account",
    timestamp: "1 week ago",
    location: "New York, USA",
    device: "Chrome Browser",
    deviceIcon: "Monitor"
  }]
  );

  const [hasMoreActivities] = useState(true);

  const tabs = [
  { id: 'personal', label: 'Personal Info', icon: 'User' },
  { id: 'security', label: 'Security', icon: 'Lock' },
  { id: 'notifications', label: 'Notifications', icon: 'Bell' },
  { id: 'preferences', label: 'Preferences', icon: 'Settings' },
  { id: 'integrations', label: 'Integrations', icon: 'Link' },
  { id: 'activity', label: 'Activity Log', icon: 'Activity' }];


  const handleImageUpload = () => {
    setIsEditingImage(true);
    setTimeout(() => {
      alert('Profile picture upload functionality would be implemented here');
      setIsEditingImage(false);
    }, 1000);
  };

  const handlePersonalInfoChange = (e) => {
    const { name, value } = e?.target;
    setPersonalFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (personalErrors?.[name]) {
      setPersonalErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSavePersonalInfo = () => {
    const errors = {};
    if (!personalFormData?.firstName?.trim()) errors.firstName = 'First name is required';
    if (!personalFormData?.lastName?.trim()) errors.lastName = 'Last name is required';
    if (!personalFormData?.email?.trim()) errors.email = 'Email is required';else
    if (!/\S+@\S+\.\S+/?.test(personalFormData?.email)) errors.email = 'Invalid email format';

    if (Object.keys(errors)?.length > 0) {
      setPersonalErrors(errors);
      return;
    }

    setIsSavingPersonal(true);
    setTimeout(() => {
      alert('Personal information updated successfully!');
      setIsSavingPersonal(false);
    }, 1500);
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e?.target;
    setPasswordData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (passwordErrors?.[name]) {
      setPasswordErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSavePassword = () => {
    const errors = {};
    if (!passwordData?.currentPassword) errors.currentPassword = 'Current password is required';
    if (!passwordData?.newPassword) errors.newPassword = 'New password is required';else
    if (passwordData?.newPassword?.length < 8) errors.newPassword = 'Password must be at least 8 characters';
    if (passwordData?.newPassword !== passwordData?.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(errors)?.length > 0) {
      setPasswordErrors(errors);
      return;
    }

    setIsSavingPassword(true);
    setTimeout(() => {
      alert('Password updated successfully!');
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setIsSavingPassword(false);
    }, 1500);
  };

  const handleToggleTwoFactor = (enabled) => {
    setTwoFactorEnabled(enabled);
    setTimeout(() => {
      alert(`Two-factor authentication ${enabled ? 'enabled' : 'disabled'} successfully!`);
    }, 500);
  };

  const handleLogoutSession = (sessionId) => {
    if (confirm('Are you sure you want to logout this session?')) {
      alert(`Session ${sessionId} logged out successfully!`);
    }
  };

  const handleNotificationChange = (id, value) => {
    setNotificationPreferences((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSaveNotifications = () => {
    setIsSavingNotifications(true);
    setTimeout(() => {
      alert('Notification preferences saved successfully!');
      setIsSavingNotifications(false);
    }, 1500);
  };

  const handlePreferenceChange = (key, value) => {
    setSystemPreferences((prev) => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSavePreferences = () => {
    setIsSavingPreferences(true);
    setTimeout(() => {
      alert('System preferences saved successfully!');
      setIsSavingPreferences(false);
    }, 1500);
  };

  const handleConnectIntegration = (id) => {
    alert(`Connecting integration ${id}...`);
  };

  const handleDisconnectIntegration = (id) => {
    if (confirm('Are you sure you want to disconnect this integration?')) {
      alert(`Integration ${id} disconnected successfully!`);
    }
  };

  const handleLoadMoreActivities = () => {
    setIsLoadingActivities(true);
    setTimeout(() => {
      alert('Loading more activities...');
      setIsLoadingActivities(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <Breadcrumb />
          
          <div className="mt-6 md:mt-8 space-y-6 md:space-y-8">
            <ProfileHeader
              userData={userData}
              onImageUpload={handleImageUpload}
              isEditingImage={isEditingImage} />


            <div className="bg-card rounded-xl shadow-md overflow-hidden">
              <div className="border-b border-border overflow-x-auto">
                <nav className="flex min-w-max md:min-w-0" aria-label="Profile sections">
                  {tabs?.map((tab) =>
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`
                        flex items-center gap-2 px-4 md:px-6 py-4 text-sm md:text-base font-medium
                        border-b-2 transition-smooth whitespace-nowrap flex-shrink-0
                        ${activeTab === tab?.id ?
                    'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'}
                      `
                    }>

                      <span className="hidden sm:inline">{tab?.label}</span>
                      <span className="sm:hidden">{tab?.label?.split(' ')?.[0]}</span>
                    </button>
                  )}
                </nav>
              </div>

              <div className="p-6 md:p-8">
                {activeTab === 'personal' &&
                <PersonalInfoForm
                  formData={personalFormData}
                  errors={personalErrors}
                  onChange={handlePersonalInfoChange}
                  onSave={handleSavePersonalInfo}
                  isSaving={isSavingPersonal} />

                }

                {activeTab === 'security' &&
                <SecuritySettings
                  passwordData={passwordData}
                  passwordErrors={passwordErrors}
                  onPasswordChange={handlePasswordChange}
                  onPasswordSave={handleSavePassword}
                  isSavingPassword={isSavingPassword}
                  twoFactorEnabled={twoFactorEnabled}
                  onToggleTwoFactor={handleToggleTwoFactor}
                  activeSessions={activeSessions}
                  onLogoutSession={handleLogoutSession} />

                }

                {activeTab === 'notifications' &&
                <NotificationPreferences
                  preferences={notificationPreferences}
                  onChange={handleNotificationChange}
                  onSave={handleSaveNotifications}
                  isSaving={isSavingNotifications} />

                }

                {activeTab === 'preferences' &&
                <SystemPreferences
                  preferences={systemPreferences}
                  onChange={handlePreferenceChange}
                  onSave={handleSavePreferences}
                  isSaving={isSavingPreferences} />

                }

                {activeTab === 'integrations' &&
                <IntegrationSettings
                  integrations={integrations}
                  onConnect={handleConnectIntegration}
                  onDisconnect={handleDisconnectIntegration} />

                }

                {activeTab === 'activity' &&
                <ActivityLog
                  activities={activities}
                  onLoadMore={handleLoadMoreActivities}
                  hasMore={hasMoreActivities}
                  isLoading={isLoadingActivities} />

                }
              </div>
            </div>
          </div>
        </div>
      </main>
      <MobileNavigation />
    </div>);

};

export default UserProfile;