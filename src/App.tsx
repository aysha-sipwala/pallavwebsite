import { useEffect } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Work from './pages/Work'
import { useRoute } from './router'

const TITLES = {
  home: 'Pallav — Rankings bhi chahiye, mountains bhi',
  work: 'Work — Pallav',
}

export default function App() {
  const route = useRoute()

  useEffect(() => {
    document.title = TITLES[route]
  }, [route])

  return (
    <div className="flex min-h-[100svh] flex-col bg-page text-ink">
      <Header route={route} />
      {route === 'work' ? <Work /> : <Home />}
      <Footer />
    </div>
  )
}
