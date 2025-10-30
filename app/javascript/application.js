// Entry point for the build script in your package.json
import '@hotwired/turbo'
console.log('Executing application.js')
window.addEventListener('turbo:load', () => {
  console.log('turbo:load')
})
