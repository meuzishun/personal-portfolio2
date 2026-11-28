import { iconsContainer } from '../components/tech-icons.js';

const about = document.createElement('section');
about.classList.add('about');
about.id = 'about';

const heading2 = document.createElement('h2');
heading2.textContent = 'About me';
about.appendChild(heading2);

const blurb = document.createElement('p');
blurb.textContent =
  'I have a background in higher education, teaching music. I started learning programming to help my students gain proficiency in certain skills and found a whole new endeavor to pursue. I am constantly learning and striving to improve my skills, and I am eager to use my knowledge and creativity to build innovative and engaging websites.';
about.appendChild(blurb);
about.appendChild(iconsContainer);

export { about };
