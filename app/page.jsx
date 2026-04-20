'use client'
import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Services from '../components/Services'
import PriceList from '../components/PriceList'
import Projects from '../components/Projects'
import Testimonials from '../components/Testimonials'
import Maps from '../components/Maps'
import Contact from '../components/Contact'
import RainCanvas from '../components/RainCanvas'
import Footer from '../components/Footer'

function useScrollReveal() {
  useEffect(() => {
    const t = setTimeout(() => {
      const els = document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale')
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('revealed'), Number(e.target.dataset.delay||0))
            obs.unobserve(e.target)
          }
        })
      }, {threshold:0.08,rootMargin:'0px 0px -40px 0px'})
      els.forEach(el => obs.observe(el))
      return () => obs.disconnect()
    }, 80)
    return () => clearTimeout(t)
  }, [])
}

export default function HomePage() {
  useScrollReveal()
  return (
    <div className="app">
      <Navbar/>
      <RainCanvas/>
      <Hero/>
      <About/>
      <Skills/>
      <Services/>
      <PriceList/>
      <Projects/>
      <Testimonials/>
      <Maps/>
      <Contact/>
      <Footer/>
    </div>
  )
}
