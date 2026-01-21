import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const IntegrationSettings = ({ integrations, onConnect, onDisconnect }) => {
  return (
    <div className="bg-card rounded-xl p-6 md:p-8 shadow-md">
      <h2 className="text-xl md:text-2xl font-heading font-semibold text-foreground mb-6">
        Integration Settings
      </h2>
      <div className="space-y-4">
        {integrations?.map((integration) => (
          <div
            key={integration?.id}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 md:p-6 bg-muted rounded-lg"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-card rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                <Icon name={integration?.icon} size={24} color="var(--color-primary)" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base md:text-lg font-heading font-medium text-foreground">
                  {integration?.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {integration?.description}
                </p>
                {integration?.connected && (
                  <div className="flex items-center gap-2 mt-2">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-success/10 text-success rounded text-xs font-medium">
                      <Icon name="CheckCircle" size={12} />
                      Connected
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Last synced: {integration?.lastSync}
                    </span>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              {integration?.connected ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onDisconnect(integration?.id)}
                    iconName="Unplug"
                    iconPosition="left"
                  >
                    Disconnect
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Settings"
                  >
                    Configure
                  </Button>
                </>
              ) : (
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => onConnect(integration?.id)}
                  iconName="Link"
                  iconPosition="left"
                >
                  Connect
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
        <div className="flex items-start gap-3">
          <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">
              API Access & Webhooks
            </p>
            <p className="text-xs md:text-sm text-muted-foreground mt-1">
              Need to integrate with custom systems? Generate API tokens and configure webhooks in the developer settings.
            </p>
            <Button
              variant="link"
              size="sm"
              className="mt-2 px-0"
              iconName="ExternalLink"
              iconPosition="right"
            >
              View Developer Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationSettings;