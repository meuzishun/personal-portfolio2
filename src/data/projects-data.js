function importAll(r) {
  const images = {};
  r.keys().forEach((item) => {
    images[item.replace('./', '')] = r(item);
  });
  return images;
}

const images = importAll(
  require.context('../assets/images/projects/', false, /\.(png|jpe?g|svg|gif)$/)
);

// Only projects marked `featured: true` are shown on the site.
// `link` (live site) and `repository` are optional; leave either out
// and its button is not shown.
const projectsData = [
  {
    featured: true,
    title: 'Player Piano',
    imageFile: images['playerPiano.jpg'],
    description:
      'An ear-training app for music students. It plays short melodic patterns, the student plays them back on the on-screen piano or their computer keyboard, and each note is checked as they go. All sound is synthesized in the browser with the Web Audio API.',
    tech: ['JavaScript', 'Web Audio API', 'HTML', 'CSS'],
    link: 'https://meuzishun.github.io/player-piano/',
    repository: 'https://github.com/meuzishun/player-piano',
  },
  {
    featured: true,
    title: 'Single Chord Identification',
    imageFile: images['single-chord-id.jpg'],
    description:
      'An ear-training app for music theory students. It plays a progression to set the key, then a random chord from the categories the student picks, from diatonic triads and inversions to secondary dominants, borrowed chords, and augmented sixths. The student names it by Roman numeral. Sampled piano audio is loaded and scheduled with the Web Audio API.',
    tech: ['JavaScript', 'Web Audio API', 'HTML', 'Sass'],
    link: 'https://meuzishun.github.io/single-chord-identification/',
    repository: 'https://github.com/meuzishun/single-chord-identification',
  },
  {
    title: "You're Gonna Make Me Blog",
    imageFile: images['blog-image.jpg'],
    description:
      'A full-stack blogging platform: an Express and MongoDB REST API with JWT authentication, plus a React front end for readers. Login state is shared through React context, and API request state is managed with useReducer.',
    tech: ['React', 'React Router', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    link: 'https://meuzishun.github.io/blog-client/',
    repository: 'https://github.com/meuzishun/blog-client',
  },
  {
    title: "Where's Waldo",
    imageFile: images['waldo.jpg'],
    description:
      "A photo-tagging game based on the children's books. Players race to find the hidden characters, and the fastest times are saved to a Firebase leaderboard.",
    tech: ['React', 'Firebase', 'Firestore'],
    link: 'https://whereswaldo-ea81f.web.app/',
    repository: 'https://github.com/meuzishun/wheres-waldo',
  },
  {
    title: 'Battleship',
    imageFile: images['battleship.jpg'],
    description:
      'The classic board game against a computer opponent. After a hit, the AI stops firing at random and targets the surrounding cells until the ship is sunk. Ship, board, and player logic is unit-tested with Jest.',
    tech: ['JavaScript', 'Jest'],
    link: 'https://meuzishun.github.io/battleship/',
    repository: 'https://github.com/meuzishun/battleship',
  },
  {
    title: 'Social Media App',
    imageFile: images['socialMedia.jpg'],
    description:
      'A social media app modeled on platforms like Twitter and Facebook.',
    link: 'https://meuzishun.github.io/social-media-app/',
    repository: 'https://github.com/meuzishun/social-media-app',
  },
  {
    title: 'Weather App',
    imageFile: images['weather.jpg'],
    description:
      'A weather app that uses the OpenWeather API to show conditions for any location, in the units of the user\'s choice.',
    link: 'https://meuzishun.github.io/weather-app2/',
    repository: 'https://github.com/meuzishun/weather-app2',
  },
  {
    title: 'Restaurant Landing Page',
    imageFile: images['restaurant.jpg'],
    description: 'A slightly satirical landing page for a restaurant.',
    link: 'https://meuzishun.github.io/restaurant-page/',
    repository: 'https://github.com/meuzishun/restaurant-page',
  },
  {
    title: 'Tic-Tac-Toe',
    imageFile: images['tictactoe.jpg'],
    description:
      'A digital version of the classic game. Two players can play against each other, or one player can take on an AI opponent.',
    link: 'https://meuzishun.github.io/tic-tac-toe/',
    repository: 'https://github.com/meuzishun/tic-tac-toe',
  },
  {
    title: 'Shopping Cart',
    imageFile: images['shopping.jpg'],
    description:
      'A shopping cart application built with React and React Router.',
    link: 'https://meuzishun.github.io/shopping-cart/',
    repository: 'https://github.com/meuzishun/shopping-cart',
  },
  {
    title: 'Memory Card',
    imageFile: images['cardGame.jpg'],
    description:
      'A card game in which the player tries to choose as many unique cards as they can without repeating.',
    link: 'https://meuzishun.github.io/memory_card/',
    repository: 'https://github.com/meuzishun/memory_card',
  },
  {
    title: 'CV Creator',
    imageFile: images['cv.jpg'],
    description:
      'An app that lets users create their own CV from a template.',
    link: 'https://meuzishun.github.io/cv-project/',
    repository: 'https://github.com/meuzishun/cv-project',
  },
];

export { projectsData };
