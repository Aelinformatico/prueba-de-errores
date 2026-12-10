"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"

const reducedMotionQuery = "(prefers-reduced-motion: reduce)"

function subscribeToReducedMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

function prefersReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches
}

function getServerReducedMotion() {
  return true
}

function playVideo(video: HTMLVideoElement) {
  if (!video.getAttribute("src")) {
    video.src = "/videos/6286095-background-1080.mp4"
  }
  void video.play().catch((error: unknown) => {
    if (error instanceof DOMException && error.name === "NotAllowedError") return
    if (error instanceof DOMException && error.name === "AbortError" && video.paused) return
    console.error("No se pudo reproducir el vídeo de fondo.", error)
  })
}

export function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    prefersReducedMotion,
    getServerReducedMotion
  )
  const [userChoice, setUserChoice] = useState<boolean | null>(null)
  const shouldPlay = userChoice ?? !reducedMotion

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (!shouldPlay) {
      video.pause()
      return
    }

    let timeoutId: number | undefined
    const startVideo = () => {
      if (video.getAttribute("src")) {
        if (video.paused) playVideo(video)
        return
      }
      timeoutId = window.setTimeout(() => {
        playVideo(video)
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
  }, [shouldPlay])

  return (
    <>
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
      <button
        type="button"
        onClick={() => {
          if (!shouldPlay && videoRef.current) playVideo(videoRef.current)
          setUserChoice(!shouldPlay)
        }}
        className="absolute top-4 right-4 z-10 rounded bg-black px-3 py-2 text-sm text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        {shouldPlay ? "Pausar vídeo de fondo" : "Reproducir vídeo de fondo"}
      </button>
    </>
  )
}
