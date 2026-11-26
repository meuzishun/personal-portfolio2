import '../sass/style.scss';
import { homeWrapper } from './pages/home';

document.body.appendChild(homeWrapper);

const setMobileHeight = () => {
  const styleSheet = document.querySelector(':root');
  let vh = window.innerHeight * 0.01;
  styleSheet.style.setProperty('--vh', `${vh}px`);
};

window.addEventListener('load', setMobileHeight);
window.addEventListener('resize', setMobileHeight);
