// Runs before the page draws: use the visitor's saved theme, otherwise their system setting.
(function () {
  var theme = 'dark'
  try {
    var saved = localStorage.getItem('portfolio-theme')
    if (saved === 'light' || saved === 'dark') theme = saved
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) theme = 'light'
  } catch (e) {}
  document.documentElement.dataset.theme = theme
  var meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#10120f' : '#f6f7f2')
})()
