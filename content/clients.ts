export interface ClientLogoItem {
  id: string;
  name: string;
  logoSrc: string;
  alt: string;
  href?: string;
}

export interface ClientsContent {
  title: string;
  items: ClientLogoItem[];
}

export const clientsContent: ClientsContent = {
  title: 'Trusted by real estate professionals',
  // Leave empty until real, approved client logos are supplied.
  items: [],
};
