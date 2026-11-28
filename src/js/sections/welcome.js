import headshotFile from '../../assets/images/headshot.jpg';
import { createContactLinks } from '../components/contact-icons.js';
import { pitch, resumeUrl } from '../../data/site-config.js';

const welcome = document.createElement('section');
welcome.classList.add('welcome');
welcome.id = 'welcome';

const intro = document.createElement('div');
intro.classList.add('intro');
welcome.appendChild(intro);

//* Photo
const photo = document.createElement('img');
photo.classList.add('intro-photo');
photo.src = headshotFile;
photo.alt = 'Andrew Smith';
photo.width = 280;
photo.height = 280;
intro.appendChild(photo);

//* Text
const text = document.createElement('div');
text.classList.add('intro-text');
intro.appendChild(text);

const name = document.createElement('h1');
name.classList.add('intro-name');
name.textContent = 'Andrew Smith';
text.appendChild(name);

const role = document.createElement('p');
role.classList.add('intro-role');
role.textContent = 'Software Engineer';
text.appendChild(role);

const pitchText = document.createElement('p');
pitchText.classList.add('intro-pitch');
pitchText.textContent = pitch;
text.appendChild(pitchText);

//* Actions
const actions = document.createElement('div');
actions.classList.add('intro-actions');
text.appendChild(actions);

const projectsButton = document.createElement('a');
projectsButton.classList.add('button-primary');
projectsButton.href = '#portfolio';
projectsButton.textContent = 'View projects';
actions.appendChild(projectsButton);

// Only shown once a résumé link is set in site-config.js.
if (resumeUrl) {
  const resumeButton = document.createElement('a');
  resumeButton.classList.add('button-secondary');
  resumeButton.href = resumeUrl;
  resumeButton.textContent = 'Résumé';
  resumeButton.target = '_blank';
  resumeButton.rel = 'noopener noreferrer';
  resumeButton.setAttribute('aria-label', 'Résumé (opens in new tab)');
  actions.appendChild(resumeButton);
}

text.appendChild(createContactLinks());

export { welcome };
