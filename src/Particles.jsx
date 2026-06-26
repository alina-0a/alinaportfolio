import { useEffect } from "react"

export default function Particles() {
  useEffect(() => {
    const canvas = document.getElementById("particles")
    const ctx = canvas.getContext("2d")

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resize()
    window.addEventListener("resize", resize)

    let particles = Array.from({ length: 120 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: Math.random() * 4,
      speed: 0.5 + Math.random()
    }))

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(180,0,120,0.6)"
        ctx.fill()

        p.y += p.speed
        if (p.y > canvas.height) p.y = 0
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => window.removeEventListener("resize", resize)
  }, [])

  return <canvas id="particles" className="fixed inset-0 -z-10" />
}