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

  // Each link is optional: a project with no public site or repo just
  // leaves that button out (and the row is skipped if both are missing).
  const links = [
    {
      href: link,
      text: 'Live Site',
      label: 'live site',
      className: 'project-live-link',
    },
    {
      href: repository,
      text: 'Repo',
      label: 'repository',
      className: 'project-repo-link',
    },
  ].filter(({ href }) => href);

  if (links.length > 0) {
    const projectLinks = document.createElement('div');
    projectLinks.classList.add('project-links');
    links.forEach(({ href, text, label, className }) => {
      const anchor = document.createElement('a');
      anchor.classList.add(className);
      anchor.href = href;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.textContent = text;
      anchor.setAttribute('aria-label', `${title} ${label} (opens in new tab)`);
      projectLinks.appendChild(anchor);
    });
    projectCard.appendChild(projectLinks);
  }

  return projectCard;
}

export { createProjectCard };
