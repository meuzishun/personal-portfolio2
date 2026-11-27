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
  },
];

const linksContainer = document.createElement('div');
linksContainer.classList.add('links');

contactLinks.forEach(({ label, href, iconFile }) => {
  const link = document.createElement('a');
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  const icon = document.createElement('img');
  icon.classList.add('icon');
  icon.src = iconFile;
  icon.alt = `${label} (opens in new tab)`;

  link.appendChild(icon);
  linksContainer.appendChild(link);
});

export { linksContainer };
