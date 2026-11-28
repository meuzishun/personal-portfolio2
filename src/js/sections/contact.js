import { emailContainer } from '../components/email.js';
import { createContactLinks } from '../components/contact-icons.js';

const contact = document.createElement('section');
contact.classList.add('contact');
contact.id = 'contact';

const callToAction = document.createElement('div');
callToAction.classList.add('call-to-action');

const heading2 = document.createElement('h2');
heading2.textContent = 'Contact me';
callToAction.appendChild(heading2);

const blurb = document.createElement('p');
blurb.textContent =
  "If you're working on something that needs to scale, or just needs explaining, let's talk.";
callToAction.appendChild(blurb);

contact.appendChild(callToAction);
contact.appendChild(emailContainer);
contact.appendChild(createContactLinks());

export { contact };
