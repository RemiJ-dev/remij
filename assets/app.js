// start the Stimulus application
import './stimulus_bootstrap.js';

import 'bootstrap';

// Styles: compiled by Vite, extracted to a CSS file in the build (reprise_entry_link_tags('app'))
import './styles/app.scss';
import '@fortawesome/fontawesome-pro/css/fontawesome.css';
import '@fortawesome/fontawesome-pro/css/sharp-solid.css';
import '@fortawesome/fontawesome-pro/css/sharp-light.css';
import '@fortawesome/fontawesome-pro/css/sharp-regular.css';
import '@fortawesome/fontawesome-pro/css/brands.css';

// Applied immediately to prevent flash of wrong theme
const stored = localStorage.getItem('theme');
const preferred = stored ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
document.documentElement.setAttribute('data-bs-theme', preferred);
