import { useEffect } from "react"
import p5 from "p5"

export default function Flower() {
  useEffect(() => {
    const sketch = (p) => {
      let angle = 0

      p.setup = () => {
        const canvas = p.createCanvas(400, 400)
        canvas.parent("flower-container")
        p.angleMode(p.DEGREES)
      }

      p.draw = () => {
        p.clear()

        p.translate(p.width / 2, p.height / 2)

        let floatOffset = p.sin(p.frameCount * 1.2) * 15
        p.translate(0, floatOffset)

        p.noStroke()

        for (let i = 0; i < 6; i++) {
          p.fill(200, 120, 255, 20)
          p.ellipse(0, 0, 200 + i * 20)
        }

        p.rotate(angle)

        for (let i = 0; i < 10; i++) {
          p.push()
          p.rotate(i * 36)
          p.fill(255, 120, 180, 170)
          p.ellipse(60, 0, 110, 45)
          p.pop()
        }

        p.fill(255, 200, 0, 200 + p.sin(p.frameCount * 5) * 55)
        p.ellipse(0, 0, 65, 65)

        angle += 0.4
      }
    }

    const instance = new p5(sketch)

    return () => instance.remove()
  }, [])

  return <div id="flower-container" className="w-[400px] h-[400px]" />
}