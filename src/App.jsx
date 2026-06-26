import { useEffect, useState } from "react"
import Particles from "./Particles"
import Flower from "./Flower"

export default function App() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  const [text, setText] = useState("")
  const fullText = "Designing the Future"

  useEffect(() => {
    let p = 0
    const interval = setInterval(() => {
      p += 2
      setProgress(p)
      if (p >= 100) clearInterval(interval)
    }, 20)

    setTimeout(() => setLoading(false), 2200)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    let i = 0
    let deleting = false

    const loop = () => {
      const el = document.getElementById("typing")

      if (!deleting) {
        setText(fullText.substring(0, i++))
        if (i > fullText.length) {
          deleting = true
          setTimeout(loop, 2000)
          return
        }
      } else {
        setText(fullText.substring(0, i--))
        if (i === 0) deleting = false
      }

      setTimeout(loop, deleting ? 40 : 90)
    }

    loop()
  }, [])

  if (loading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-pink-100">
        <div className="text-pink-600 font-bold text-2xl mb-4">
          Loading...
        </div>

        <div className="w-64 h-2 bg-white rounded-full overflow-hidden">
          <div
            className="h-full bg-pink-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    )
  }

  return (
    <>
      <Particles />

      <nav className="fixed top-0 w-full flex justify-between px-10 py-4 bg-white z-50">
        <div className="font-bold text-pink-600">AA</div>

        <div className="flex gap-4 text-pink-600 text-sm">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Connect</a>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-between px-16 pt-24"
      >
        <div>
          <h1 className="text-6xl font-bold text-pink-600">
            Alina Amer
          </h1>

          <p className="text-lg mt-3 opacity-70">
            {text}
          </p>

          <div className="flex flex-wrap gap-2 mt-5">
            {["Python", "Java", "JavaScript", "HTML", "CSS"].map((s) => (
              <span
                key={s}
                className="px-4 py-1 rounded-full bg-pink-100 border border-pink-300 text-sm"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-4 opacity-70 text-sm">
            Gym • Reading • Travel • Design • Beauty
          </div>
        </div>

        <Flower />
      </section>

      {/* ABOUT */}
      <section id="about" className="px-16 py-24">
        <h2 className="text-3xl font-bold text-pink-600 mb-6">
          About Me
        </h2>

        <div className="bg-white/60 p-6 rounded-2xl max-w-2xl backdrop-blur-md">
          Hi! I'm Alina, a Computer Science student at Laurier.
          I like building meaningful, aesthetic, and useful things.
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-16 py-24">
        <h2 className="text-3xl font-bold text-pink-600 mb-6">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <a className="bg-white/60 p-6 rounded-2xl" href="#">
            Frogger Game
          </a>

          <a className="bg-white/60 p-6 rounded-2xl" href="#">
            OOP Game
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-16 py-24 text-center">
        <h2 className="text-3xl font-bold text-pink-600 mb-6">
          Connect
        </h2>

        <a
          className="px-6 py-3 bg-pink-500 text-white rounded-full"
          href="mailto:alina0amer@gmail.com"
        >
          Email Me
        </a>
      </section>
    </>
  )
}