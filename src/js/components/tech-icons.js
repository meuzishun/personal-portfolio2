import htmlIconFile from '../../assets/icons/tech/html5-original.svg';
import cssIconFile from '../../assets/icons/tech/css3-original.svg';
import jsIconFile from '../../assets/icons/tech/javascript-original.svg';
import gitIconFile from '../../assets/icons/tech/git-original.svg';
import npmIconFile from '../../assets/icons/tech/npm-original-wordmark.svg';
import sassIconFile from '../../assets/icons/tech/sass-original.svg';
import reactIconFile from '../../assets/icons/tech/react-original.svg';
import nodejsIconFile from '../../assets/icons/tech/nodejs-original.svg';
import jestIconFile from '../../assets/icons/tech/jest-plain.svg';
import webpackIconFile from '../../assets/icons/tech/webpack.svg';
import firebaseIconFile from '../../assets/icons/tech/firebase.svg';

const techIcons = [
  { name: 'HTML5', file: htmlIconFile },
  { name: 'CSS3', file: cssIconFile },
  { name: 'JavaScript', file: jsIconFile },
  { name: 'Git', file: gitIconFile },
  { name: 'npm', file: npmIconFile },
  { name: 'Sass', file: sassIconFile },
  { name: 'React', file: reactIconFile },
  { name: 'Node.js', file: nodejsIconFile },
  { name: 'Jest', file: jestIconFile },
  { name: 'Webpack', file: webpackIconFile },
  { name: 'Firebase', file: firebaseIconFile },
];

const iconsContainer = document.createElement('div');
iconsContainer.classList.add('icons-container');

const icons = document.createElement('div');
icons.classList.add('tech-icons');
iconsContainer.appendChild(icons);

// The list is rendered twice so the carousel can loop seamlessly.
// The second copy is hidden from assistive technology.
for (let i = 0, l = techIcons.length * 2; i < l; i++) {
  const { name, file } = techIcons[i % techIcons.length];
  const isDuplicate = i >= techIcons.length;
  const icon = document.createElement('img');
  icon.classList.add('icon');
  icon.src = file;
  icon.alt = isDuplicate ? '' : name;
  if (isDuplicate) icon.setAttribute('aria-hidden', 'true');
  icons.appendChild(icon);
}

export { iconsContainer };
