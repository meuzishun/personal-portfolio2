import { themeSwitch } from '../components/theme-switch.js';

const header = document.createElement('header');
header.classList.add('header');

const topLink = document.createElement('a');
topLink.href = '#top';
header.appendChild(topLink);

const title = document.createElement('h1');
title.classList.add('heading1');
title.textContent = 'Andrew Smith, Software Engineer';
topLink.appendChild(title);

header.appendChild(themeSwitch);

export { header };
