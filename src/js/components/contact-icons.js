import githubIconFile from '../../assets/icons/contact/github-original.svg';

const contactLinks = [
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

  const icon = document.createElement('object');
  icon.classList.add('icon');
  icon.type = 'image/svg+xml';
  icon.data = iconFile;

  link.appendChild(icon);
  linksContainer.appendChild(link);
});

export { linksContainer };
