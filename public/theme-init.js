;(function () {
  try {
    var stored = localStorage.getItem('sk-portfolio-theme')
    var theme = stored === 'light' || stored === 'dark' ? stored : 'light'
    document.documentElement.dataset.theme = theme
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
  } catch {
    document.documentElement.dataset.theme = 'light'
  }
})()
