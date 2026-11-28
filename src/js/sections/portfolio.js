import { createProjectCard } from '../components/create-project-card.js';
import { projectsData } from '../../data/projects-data.js';

const portfolio = document.createElement('section');
portfolio.classList.add('portfolio');
portfolio.id = 'portfolio';

const heading = document.createElement('h2');
heading.classList.add('portfolio-title');
heading.textContent = 'Projects';
portfolio.appendChild(heading);

const projectList = document.createElement('div');
projectList.classList.add('project-list');
portfolio.appendChild(projectList);

projectsData
  .filter((project) => project.featured)
  .forEach((project) => {
    const projectCard = createProjectCard(project);
    projectList.appendChild(projectCard);
  });

export { portfolio };
