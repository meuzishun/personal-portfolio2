import githubIconFile from '../../assets/icons/contact/github-original.svg';
import linkedInIconFile from '../../assets/icons/contact/linkedin-original.svg';

const contactLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/andrew-sm1th/',
    iconFile: linkedInIconFile
  },
  {
    label: 'GitHub',
    href: 'https://github.com/meuzishun',
    iconFile: githubIconFile,
    // The GitHub logo is single-color white, so it is darkened in the
    // light theme.
    mono: true,
  },
];

// Returns a new container each time so the links can appear in more
// than one place on the page.
function createContactLinks() {
  const linksContainer = document.createElement('div');
  linksContainer.classList.add('links');

  contactLinks.forEach(({ label, href, iconFile, mono }) => {
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    const icon = document.createElement('img');
    icon.classList.add('icon');
    if (mono) icon.classList.add('icon-mono');
    icon.src = iconFile;
    icon.alt = `${label} (opens in new tab)`;

    link.appendChild(icon);
    linksContainer.appendChild(link);
  });

  return linksContainer;
}

export { createContactLinks };
