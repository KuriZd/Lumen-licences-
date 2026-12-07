import photoshop from '../assets/adobe/photoshop.svg?url';
import illustrator from '../assets/adobe/illustrator.svg?url';
import premiere from '../assets/adobe/premiere.svg?url';
import afterEffects from '../assets/adobe/after-effects.svg?url';
import indesign from '../assets/adobe/indesign.svg?url';
import lightroom from '../assets/adobe/lightroom.svg?url';
import acrobat from '../assets/adobe/acrobat.svg?url';
import firefly from '../assets/adobe/firefly.svg?url';
import express from '../assets/adobe/express.svg?url';
import audition from '../assets/adobe/audition.svg?url';
import animate from '../assets/adobe/animate.svg?url';
import dreamweaver from '../assets/adobe/dreamweaver.svg?url';

export interface AdobeApp {
  name: string;
  logo: string;
}

export const INCLUDED_APPS: readonly AdobeApp[] = [
  { name: 'Photoshop', logo: photoshop },
  { name: 'Illustrator', logo: illustrator },
  { name: 'Premiere Pro', logo: premiere },
  { name: 'After Effects', logo: afterEffects },
  { name: 'InDesign', logo: indesign },
  { name: 'Lightroom', logo: lightroom },
  { name: 'Acrobat Pro', logo: acrobat },
  { name: 'Firefly', logo: firefly },
  { name: 'Adobe Express', logo: express },
  { name: 'Audition', logo: audition },
  { name: 'Animate', logo: animate },
  { name: 'Dreamweaver', logo: dreamweaver },
];

export const EXTRA_APPS_LABEL = '+20 apps';
