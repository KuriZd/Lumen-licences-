export interface AdobeApp {
  name: string;
  /** Color del ícono provisional. TODO: reemplazar por logos oficiales (TODO.md). */
  color: string;
}

export const INCLUDED_APPS: readonly AdobeApp[] = [
  { name: 'Photoshop', color: '#31a8ff' },
  { name: 'Illustrator', color: '#ff9a00' },
  { name: 'Premiere Pro', color: '#9999ff' },
  { name: 'After Effects', color: '#7b72ff' },
  { name: 'InDesign', color: '#ff3366' },
  { name: 'Lightroom', color: '#31a8ff' },
  { name: 'Acrobat Pro', color: '#ff2a1a' },
  { name: 'Firefly', color: '#ff6a3d' },
  { name: 'Adobe Express', color: '#ff4fa3' },
  { name: 'Audition', color: '#00e4bb' },
  { name: 'Animate', color: '#ffad1f' },
  { name: 'Dreamweaver', color: '#4dd287' },
];

export const EXTRA_APPS_LABEL = '+20 apps';
