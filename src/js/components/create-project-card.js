function createProjectCard({
  title,
  imageFile,
  description,
  link,
  repository,
  tech = [],
}) {
  const projectCard = document.createElement('div');
  projectCard.classList.add('project-card');

  const projectTitle = document.createElement('h3');
  projectTitle.classList.add('project-title');
  projectTitle.textContent = title;
  projectCard.appendChild(projectTitle);

  const projectImage = document.createElement('img');
  projectImage.classList.add('project-image');
  projectImage.src = imageFile;
  projectImage.loading = 'lazy';
  projectImage.alt = `Screenshot of ${title}`;
  projectCard.appendChild(projectImage);

  const projectDescription = document.createElement('p');
  projectDescription.classList.add('project-description');
  projectDescription.textContent = description;
  projectCard.appendChild(projectDescription);

  if (tech.length > 0) {
    const projectTech = document.createElement('ul');
    projectTech.classList.add('project-tech');
    projectTech.setAttribute('aria-label', 'Built with');
    tech.forEach((name) => {
      const item = document.createElement('li');
      item.textContent = name;
      projectTech.appendChild(item);
    });
    projectCard.appendChild(projectTech);
  }

  const projectLinks = document.createElement('div');
  projectLinks.classList.add('project-links');
  projectCard.appendChild(projectLinks);

  const projectLiveLink = document.createElement('a');
  projectLiveLink.classList.add('project-live-link');
  projectLiveLink.href = link;
  projectLiveLink.target = '_blank';
  projectLiveLink.rel = 'noopener noreferrer';
  projectLiveLink.textContent = 'Live Site';
  projectLiveLink.setAttribute(
    'aria-label',
    `${title} live site (opens in new tab)`
  );
  projectLinks.appendChild(projectLiveLink);

  const projectRepoLink = document.createElement('a');
  projectRepoLink.classList.add('project-repo-link');
  projectRepoLink.href = repository;
  projectRepoLink.textContent = 'Repo';
  projectRepoLink.setAttribute(
    'aria-label',
    `${title} repository (opens in new tab)`
  );
  projectRepoLink.target = '_blank';
  projectRepoLink.rel = 'noopener noreferrer';
  projectLinks.appendChild(projectRepoLink);

  return projectCard;
}

export { createProjectCard };
