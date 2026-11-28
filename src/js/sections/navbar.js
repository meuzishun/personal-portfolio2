//* Container
const navbar = document.createElement('nav');
navbar.classList.add('navbar');

//* Links
const links = document.createElement('ul');
links.classList.add('nav-links');
navbar.appendChild(links);

//* Home
const homeListItem = document.createElement('li');
const homeLink = document.createElement('a');
homeLink.href = '#welcome';
homeLink.textContent = 'Home';
homeListItem.appendChild(homeLink);
links.appendChild(homeListItem);

//* Projects
const portfolioListItem = document.createElement('li');
const portfolioLink = document.createElement('a');
portfolioLink.href = '#portfolio';
portfolioLink.textContent = 'Projects';
portfolioListItem.appendChild(portfolioLink);
links.appendChild(portfolioListItem);

//* About
const aboutListItem = document.createElement('li');
const aboutLink = document.createElement('a');
aboutLink.href = '#about';
aboutLink.textContent = 'About';
aboutListItem.appendChild(aboutLink);
links.appendChild(aboutListItem);

//* Contact
const contactListItem = document.createElement('li');
const contactLink = document.createElement('a');
contactLink.href = '#contact';
contactLink.textContent = 'Contact';
contactListItem.appendChild(contactLink);
links.appendChild(contactListItem);

export { navbar };
