import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import logo from "../assets/tesla.png"

export default function Intro() {
  const introRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLImageElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power2.out" } })

      tl.fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1.05, duration: 1.2 }
      )
        .fromTo(
          lineRef.current,
          { width: 0 },
          { width: 200, duration: 1 },
          "-=0.4"
        )
        .fromTo(
          textRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.3"
        )
        .to(introRef.current, {
          y: "-100%",
          duration: 1.2,
          delay: 0.8,
          ease: "power4.inOut",
        })
    }, introRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={introRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
    >
      <img
        ref={logoRef}
        src={logo}
        alt="Tesla"
        className="w-40 md:w-48"
      />

      <div
        ref={lineRef}
        className="my-5 h-[2px] w-0 bg-white"
      />

      <p
        ref={textRef}
        className="text-xs tracking-[0.4em] text-white/80"
      >
        ELECTRIC FUTURE
      </p>
    </div>
  )
}
