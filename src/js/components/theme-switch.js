import { getThemePreference, setThemePreference } from '../theme.js';

const svgAttrs =
  'viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';

const options = [
  {
    value: 'system',
    label: 'System',
    icon: `<svg ${svgAttrs}><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>`,
  },
  {
    value: 'light',
    label: 'Light',
    icon: `<svg ${svgAttrs}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
  },
  {
    value: 'dark',
    label: 'Dark',
    icon: `<svg ${svgAttrs}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  },
];

const themeSwitch = document.createElement('fieldset');
themeSwitch.classList.add('theme-switch');

const legend = document.createElement('legend');
legend.classList.add('visually-hidden');
legend.textContent = 'Color theme';
themeSwitch.appendChild(legend);

const current = getThemePreference();

options.forEach(({ value, label, icon }) => {
  const id = `theme-${value}`;

  const input = document.createElement('input');
  input.type = 'radio';
  input.name = 'theme';
  input.id = id;
  input.value = value;
  input.checked = value === current;
  input.addEventListener('change', () => setThemePreference(value));

  const inputLabel = document.createElement('label');
  inputLabel.htmlFor = id;
  inputLabel.title = `${label} theme`;
  inputLabel.innerHTML = `${icon}<span class="visually-hidden">${label}</span>`;

  themeSwitch.appendChild(input);
  themeSwitch.appendChild(inputLabel);
});

export { themeSwitch };
