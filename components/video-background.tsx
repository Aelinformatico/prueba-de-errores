"use client"

import { useEffect, useRef } from "react"

export function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let timeoutId: number | undefined
    const startVideo = () => {
      timeoutId = window.setTimeout(() => {
        video.src = "/videos/6286095-background-1080.mp4"
        void video.play().catch((error: unknown) => {
          if (error instanceof DOMException && error.name === "NotAllowedError") return
          console.error("No se pudo reproducir el vídeo de fondo.", error)
        })
      }, 2000)
    }

    if (document.readyState === "complete") {
      startVideo()
    } else {
      window.addEventListener("load", startVideo, { once: true })
    }

    return () => {
      window.removeEventListener("load", startVideo)
      if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      poster="/images/images.jpeg"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
    />
  )
}
