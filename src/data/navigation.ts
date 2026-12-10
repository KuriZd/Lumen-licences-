import { COMING_SOON_PATH } from '../config/site';

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'Apps', href: '#apps' },
  { label: 'Planes', href: '#planes' },
  { label: 'Empresas', href: '#beneficios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Ayuda', href: '#faq' },
];

export interface FooterColumn {
  title: string;
  links: readonly NavLink[];
}

const soon = (label: string): NavLink => ({ label, href: COMING_SOON_PATH });

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: 'Productos',
    links: [
      { label: 'Creative Cloud Pro', href: '#planes' },
      { label: 'Apps individuales', href: '#planes' },
      { label: 'Acrobat Pro', href: '#planes' },
      { label: 'Equipos', href: '#planes' },
    ],
  },
  {
    title: 'Empresa',
    links: [soon('Nosotros'), { label: 'Contacto', href: '#contacto' }, soon('Distribuidores')],
  },
  {
    title: 'Ayuda',
    links: [
      { label: 'Centro de ayuda', href: '#faq' },
      soon('Facturación'),
      soon('Términos'),
      soon('Privacidad'),
    ],
  },
];
