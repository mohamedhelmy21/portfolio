import { renderToString } from 'preact-render-to-string';
import { Site } from './Site.jsx';

// Run once at build time, so the words are in the page before any script loads
export const html = () => renderToString(<Site />);
