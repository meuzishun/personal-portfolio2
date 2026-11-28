import { skills } from '../../data/skills.js';

// A definition list: each group label followed by its skills as tags.
function createSkillsList() {
  const list = document.createElement('dl');
  list.classList.add('skills');

  skills.forEach(({ group, items }) => {
    const label = document.createElement('dt');
    label.textContent = group;
    list.appendChild(label);

    const details = document.createElement('dd');
    const tags = document.createElement('ul');
    items.forEach((name) => {
      const tag = document.createElement('li');
      tag.textContent = name;
      tags.appendChild(tag);
    });
    details.appendChild(tags);
    list.appendChild(details);
  });

  return list;
}

export { createSkillsList };
