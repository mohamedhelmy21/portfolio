import { hydrate } from 'preact';
import { Site } from './Site.jsx';
import './site.css';

hydrate(<Site />, document.getElementById('site'));
