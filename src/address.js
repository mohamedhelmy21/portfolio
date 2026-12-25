import { CH, PROJ, DEEP } from './content.js';

// What is on screen <-> the #hash in the address
const CASES = {
  school: 'high-school',
  uni: 'university',
  senior: 'senior-year',
  service: 'military-service',
  azure: 'azure-certification',
};
// "How I built it" pages
const DEEPS = {
  park: 'family-park',
  website: 'park-website',
  guest: 'park-guest-services',
  siemens: 'siemens',
  assistant: 'park-ai-assistant',
  map: 'park-map',
  trainer: 'ai-personal-trainer',
};
const PANELS = ['contact', 'cv', 'work', 'ask', 'quiz'];
const slug = (s) => s.toLowerCase().replace(/ /g, '-');

export const writeHash = ({ map, ch, panel, proj }) => {
  const name = panel === 'deep' ? DEEPS[proj] : panel === 'case' ? CASES[proj] : panel || (map ? '' : 'story-' + slug(CH[ch].title));
  return name && '#' + name;
};
export const readHash = () => {
  const name = location.hash.slice(1),
    deep = Object.keys(DEEP).find((k) => DEEPS[k] === name),
    proj = Object.keys(CASES).find((k) => CASES[k] === name),
    ch = CH.findIndex((c, i) => i && 'story-' + slug(c.title) === name);
  if (deep) return { map: true, ch: 0, panel: 'deep', proj: deep };
  return { map: ch < 1, ch: Math.max(0, ch), panel: proj ? 'case' : PANELS.includes(name) ? name : '', proj: proj && PROJ[proj] ? proj : 'siemens' };
};
