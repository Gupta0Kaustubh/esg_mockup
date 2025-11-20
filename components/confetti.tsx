"use client"

import { useEffect } from "react"

interface ConfettiPiece {
  id: string
  left: number
  delay: number
  duration: number
  color: string
}

export function Confetti() {
  useEffect(() => {
    const colors = [
      "bg-orange-500",
      "bg-orange-400",
      "bg-blue-500",
      "bg-green-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-yellow-500",
    ]

    const pieces: ConfettiPiece[] = Array.from({ length: 50 }, (_, i) => ({
      id: `${i}`,
      left: Math.random() * 100,
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))

    const container = document.createElement("div")
    document.body.appendChild(container)

    pieces.forEach((piece) => {
      const el = document.createElement("div")
      el.className = `confetti ${piece.color}`
      el.style.cssText = `
        position: fixed;
        left: ${piece.left}%;
        top: -10px;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        pointer-events: none;
        animation: confetti-fall ${piece.duration}s ease-out forwards;
        animation-delay: ${piece.delay}s;
      `
      container.appendChild(el)
    })

    return () => {
      setTimeout(() => container.remove(), 3500)
    }
  }, [])

  return null
}
