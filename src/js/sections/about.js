import { iconsContainer } from '../components/tech-icons.js';

const about = document.createElement('section');
about.classList.add('about');
about.id = 'about';

const heading2 = document.createElement('h2');
heading2.textContent = 'About me';
about.appendChild(heading2);

const paragraphs = [
  "I'm a full-stack software engineer, a published composer, and an academic teaching music at several institutions, including Boston University. I started programming to build tools that helped my students practice core skills, and it quickly grew into a second career.",
  "Since then I've worked on last-mile delivery coordination at Wise Systems and on a lightweight meetup app at Team Forward. I like building systems that are easy to change and ready to grow, and I bring the habits teaching gave me: get the fundamentals right, explain things plainly, and treat mistakes as part of the process.",
];

paragraphs.forEach((paragraph) => {
  const blurb = document.createElement('p');
  blurb.textContent = paragraph;
  about.appendChild(blurb);
});
about.appendChild(iconsContainer);

export { about };
