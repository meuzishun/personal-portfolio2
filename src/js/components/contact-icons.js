import githubIconFile from '../../assets/icons/contact/github-original.svg';
import linkedInIconFile from '../../assets/icons/contact/linkedin-original.svg';
import emailIconFile from '../../assets/icons/contact/email-outline.svg';
import { emailAddress } from './email.js';

const contactLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/andrew-sm1th/',
    iconFile: linkedInIconFile,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/meuzishun',
    iconFile: githubIconFile,
    // The GitHub logo is single-color white, so it is darkened in the
    // light theme.
    mono: true,
  },
  {
    label: 'Email',
    href: `mailto:${emailAddress}`,
    iconFile: emailIconFile,
    // Opens the visitor's mail app rather than a new tab.
    external: false,
    mono: true,
  },
];

// Returns a new container each time so the links can appear in more
// than one place on the page.
function createContactLinks() {
  const linksContainer = document.createElement('div');
  linksContainer.classList.add('links');

  contactLinks.forEach(({ label, href, iconFile, mono, external = true }) => {
    const link = document.createElement('a');
    link.href = href;
    if (external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }

    const icon = document.createElement('img');
    icon.classList.add('icon');
    if (mono) icon.classList.add('icon-mono');
    icon.src = iconFile;
    icon.alt = external ? `${label} (opens in new tab)` : label;

    link.appendChild(icon);
    linksContainer.appendChild(link);
  });

  return linksContainer;
}

export { createContactLinks };
