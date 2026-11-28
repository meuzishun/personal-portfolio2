import { themeSwitch } from '../components/theme-switch.js';
import { navbar } from './navbar.js';

const header = document.createElement('header');
header.classList.add('header');

const topLink = document.createElement('a');
topLink.classList.add('brand');
topLink.href = '#top';
header.appendChild(topLink);

const title = document.createElement('h1');
title.classList.add('heading1');
title.textContent = 'Andrew Smith, Software Engineer';
topLink.appendChild(title);

header.appendChild(navbar);
header.appendChild(themeSwitch);

export { header };
