export type IntegrationStatus = 'live' | 'comingSoon' | 'hidden';

export type IntegrationLogoKey =
  | 'telegram'
  | 'whatsapp'
  | 'gmail'
  | 'google-calendar'
  | 'hubspot'
  | 'salesforce'
  | 'pipedrive';

export interface IntegrationItem {
  id: string;
  name: string;
  logo: IntegrationLogoKey;
  plans: string;
  status: IntegrationStatus;
}

export interface IntegrationsContent {
  titleLive: string;
  titleComingSoon: string;
  soonLabel: string;
  pauseLabel: string;
  playLabel: string;
  items: IntegrationItem[];
}

export const integrationsContent: IntegrationsContent = {
  titleLive: 'Works with the tools you already use',
  titleComingSoon: 'Built to work with your tools',
  soonLabel: 'Soon',
  pauseLabel: 'Pause logos',
  playLabel: 'Play logos',
  items: [
    {
      id: 'telegram',
      name: 'Telegram',
      logo: 'telegram',
      plans: 'All plans',
      status: 'comingSoon',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      logo: 'whatsapp',
      plans: 'All plans, where available',
      status: 'comingSoon',
    },
    {
      id: 'gmail',
      name: 'Gmail',
      logo: 'gmail',
      plans: 'All plans',
      status: 'comingSoon',
    },
    {
      id: 'google-calendar',
      name: 'Google Calendar',
      logo: 'google-calendar',
      plans: 'All plans',
      status: 'comingSoon',
    },
    {
      id: 'hubspot',
      name: 'HubSpot',
      logo: 'hubspot',
      plans: 'Growth and Team',
      status: 'comingSoon',
    },
    {
      id: 'salesforce',
      name: 'Salesforce',
      logo: 'salesforce',
      plans: 'Growth and Team',
      status: 'comingSoon',
    },
    {
      id: 'pipedrive',
      name: 'Pipedrive',
      logo: 'pipedrive',
      plans: 'Growth and Team',
      status: 'comingSoon',
    },
  ],
};
