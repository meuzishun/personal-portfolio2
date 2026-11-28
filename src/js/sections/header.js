import { themeSwitch } from '../components/theme-switch.js';
import { navbar } from './navbar.js';

const header = document.createElement('header');
header.classList.add('header');

const topLink = document.createElement('a');
topLink.classList.add('brand');
topLink.href = '#top';
header.appendChild(topLink);

// The page's main heading is in the intro; the header name is a link home.
const title = document.createElement('span');
title.classList.add('brand-name');
title.textContent = 'Andrew Smith';
topLink.appendChild(title);

header.appendChild(navbar);
header.appendChild(themeSwitch);

export { header };
