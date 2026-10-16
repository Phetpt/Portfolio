import { navigation } from "@/data/navigation"
import { useState, useEffect } from "react"
import { ThemeToggle } from "./ThemeToggle"

export function Navbar(){

  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState('hero')

  useEffect(() => {
    //Set up
    const observer = new IntersectionObserver(
      (intersectionResults) => {
        for (const result of intersectionResults) {
          if (result.isIntersecting) setActive(result.target.id)
        }
      }, {rootMargin: '-15% 0px -55% 0px'}
    )

    navigation.forEach((item) => {
      const element = document.getElementById(item.id)
      if (element) observer.observe(element)
    })
    //Cleanup
    return () => observer.disconnect();
  }, [])

  return(
    <header className="sticky top-0 z-10 border-b border-muted bg-page">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:block focus:p-3">Skip to content</a>
      <nav aria-label="Main navigation" className="mx-auto max-w-5xl px-6 py-3">
        <button 
          type="button"
          aria-expanded={expanded}
          aria-controls="nav-links"
          className="min-h-11 md:hidden"
          onClick={() => setExpanded(!expanded)}>
            Menu
        </button>
        <div id="nav-links"className={`${expanded ? 'flex' : 'hidden'} flex-col gap-3 md:flex md:flex-row md:flex-wrap`}>
          {navigation.map( (item)=> (
          <a href={`#${item.id}`} key={item.id} aria-current={active === item.id ? 'location' : undefined} 
          className="inline-flex min-h-11 items-center underline-offset-4 aria-[current=location]:underline"
          onClick={() => setExpanded(false)}>
            {item.label}
          </a>
        ) )}
        </div>
        <ThemeToggle/>
      </nav>
    </header>
  )
}   