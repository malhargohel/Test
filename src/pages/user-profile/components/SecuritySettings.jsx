import React from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const SecuritySettings = ({ 
  passwordData, 
  passwordErrors, 
  onPasswordChange, 
  onPasswordSave, 
  isSavingPassword,
  twoFactorEnabled,
  onToggleTwoFactor,
  activeSessions,
  onLogoutSession
}) => {
  return (
    <div className="bg-card rounded-xl p-6 md:p-8 shadow-md">
      <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-6">
        Security Settings
      </h2>
      <div className="space-y-6 md:space-y-8">
        <div>
          <h3 className="text-lg font-heading font-medium text-foreground mb-4">
            Change Password
          </h3>
          <div className="space-y-4">
            <Input
              label="Current Password"
              type="password"
              name="currentPassword"
              value={passwordData?.currentPassword}
              onChange={onPasswordChange}
              error={passwordErrors?.currentPassword}
              required
              placeholder="Enter current password"
            />
            <Input
              label="New Password"
              type="password"
              name="newPassword"
              value={passwordData?.newPassword}
              onChange={onPasswordChange}
              error={passwordErrors?.newPassword}
              required
              description="Must be at least 8 characters with uppercase, lowercase, and numbers"
              placeholder="Enter new password"
            />
            <Input
              label="Confirm New Password"
              type="password"
              name="confirmPassword"
              value={passwordData?.confirmPassword}
              onChange={onPasswordChange}
              error={passwordErrors?.confirmPassword}
              required
              placeholder="Confirm new password"
            />
            <div className="flex justify-end">
              <Button
                variant="default"
                onClick={onPasswordSave}
                loading={isSavingPassword}
                iconName="Lock"
                iconPosition="left"
              >
                Update Password
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-heading font-medium text-foreground mb-4">
            Two-Factor Authentication
          </h3>
          <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
            <div className="flex-1">
              <p className="text-sm md:text-base text-foreground font-medium mb-1">
                Enhanced Security Protection
              </p>
              <p className="text-sm text-muted-foreground">
                Add an extra layer of security to your account by requiring a verification code in addition to your password
              </p>
            </div>
            <Checkbox
              checked={twoFactorEnabled}
              onChange={(e) => onToggleTwoFactor(e?.target?.checked)}
              size="lg"
            />
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <h3 className="text-lg font-heading font-medium text-foreground mb-4">
            Active Sessions
          </h3>
          <div className="space-y-3">
            {activeSessions?.map((session) => (
              <div
                key={session?.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-muted rounded-lg"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={session?.deviceIcon} size={20} color="var(--color-primary)" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm md:text-base font-medium text-foreground">
                      {session?.device}
                    </p>
                    <p className="text-xs md:text-sm text-muted-foreground mt-1">
                      {session?.location} • {session?.lastActive}
                    </p>
                    {session?.isCurrent && (
                      <span className="inline-block mt-2 px-2 py-1 bg-success/10 text-success text-xs rounded">
                        Current Session
                      </span>
                    )}
                  </div>
                </div>
                {!session?.isCurrent && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onLogoutSession(session?.id)}
                    iconName="LogOut"
                    iconPosition="left"
                  >
                    Logout
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecuritySettings;