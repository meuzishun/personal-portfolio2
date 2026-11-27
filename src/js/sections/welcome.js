import { about } from '../components/about.js';

const welcome = document.createElement('section');
welcome.classList.add('welcome');
welcome.id = 'welcome';
welcome.appendChild(about);

export { welcome };
