const themeSwitch = document.querySelector(
  '.theme-switch input[type="checkbox"]',
);
const currentTheme = localStorage.getItem('theme');

if (currentTheme) {
  document.documentElement.setAttribute('data-theme', currentTheme);

  if (currentTheme === 'dark') {
    if (themeSwitch) {
      themeSwitch.checked = true;
    }
  }
}

swapTheme = (e) => {
  if (e.target.checked) {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
  }
};

if (themeSwitch) {
  themeSwitch.addEventListener('change', swapTheme, false);
}
