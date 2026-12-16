import '@fontsource-variable/dm-sans'
import '@fontsource-variable/fraunces'
import './style.css'

const params = new URLSearchParams(location.search)
if (params.has('plant') || params.has('readings')) {
  document.querySelector('#plant-page')!.removeAttribute('hidden')
  document.querySelector('#plant-nav')!.removeAttribute('hidden')
  void import('./plant').then(() => {
    // The analysis is inserted after the document's initial fragment navigation.
    if (location.hash === '#analysis')
      document.getElementById('analysis')?.scrollIntoView()
  })
} else {
  document.querySelector('#plant-page')!.remove()
  document.querySelector('#plant-nav')!.remove()
  void import('./home')
}
