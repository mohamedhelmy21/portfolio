import { CH, PROJ } from './content.js';

// What is on screen <-> the #hash in the address
const CASES = {
  siemens: 'siemens',
  park: 'family-park',
  trainer: 'ai-personal-trainer',
  school: 'high-school',
  uni: 'university',
  senior: 'senior-year',
  service: 'military-service',
  azure: 'azure-certification',
};
const PANELS = ['contact', 'cv', 'work', 'ask', 'quiz'];
const slug = (s) => s.toLowerCase().replace(/ /g, '-');

export const writeHash = ({ map, ch, panel, proj }) => {
  const name = panel === 'case' ? CASES[proj] : panel || (map ? '' : 'story-' + slug(CH[ch].title));
  return name && '#' + name;
};
export const readHash = () => {
  const name = location.hash.slice(1),
    proj = Object.keys(CASES).find((k) => CASES[k] === name),
    ch = CH.findIndex((c, i) => i && 'story-' + slug(c.title) === name);
  return { map: ch < 1, ch: Math.max(0, ch), panel: proj ? 'case' : PANELS.includes(name) ? name : '', proj: proj && PROJ[proj] ? proj : 'siemens' };
};
