import { createSkillsList } from '../components/skills-list.js';

const about = document.createElement('section');
about.classList.add('about');
about.id = 'about';

const heading2 = document.createElement('h2');
heading2.textContent = 'About';
about.appendChild(heading2);

// Each paragraph is a list of parts: plain text, or { text, href } for a
// link that opens in a new tab.
const paragraphs = [
  [
    "I'm a full-stack software engineer, a published composer, and an educator at several higher education institutions in the New England area. I started programming to build tools that helped my students practice core skills, and it quickly grew into a second career.",
  ],
  [
    "Since then I've built the UI for Aurora, the AI integration in ",
    { text: 'Wise Systems', href: 'https://www.wisesystems.com/' },
    "' last-mile delivery platform. At Team Forward, I was one of the top contributors to ",
    { text: 'Spark', href: 'https://www.startspark.io/' },
    ', an app for organizing small local meetups, shipping several end-to-end features on the way to its MVP.',
  ],
  [
    'These days I work mostly in TypeScript: React and TanStack Query on the front end, Hono and PostgreSQL on the back end, running on Cloudflare Workers. I like building systems that are easy to change and ready to grow, and I bring the habits teaching gave me: get the fundamentals right, explain things plainly, and treat mistakes as part of the process.',
  ],
];

paragraphs.forEach((parts) => {
  const blurb = document.createElement('p');
  parts.forEach((part) => {
    if (typeof part === 'string') {
      blurb.append(part);
      return;
    }
    const link = document.createElement('a');
    link.href = part.href;
    link.textContent = part.text;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `${part.text} (opens in new tab)`);
    blurb.appendChild(link);
  });
  about.appendChild(blurb);
});

const skillsHeading = document.createElement('h3');
skillsHeading.classList.add('skills-title');
skillsHeading.textContent = 'Skills';
about.appendChild(skillsHeading);
about.appendChild(createSkillsList());

export { about };
