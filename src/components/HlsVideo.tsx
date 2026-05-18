import { useEffect, useRef } from 'react'
import Hls from 'hls.js'

const MUX_HLS =
  'https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8'

type HlsVideoProps = {
  className?: string
  flipVertical?: boolean
}

export function HlsVideo({ className = '', flipVertical = false }: HlsVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let hls: Hls | null = null

    if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true, lowLatencyMode: false })
      hls.loadSource(MUX_HLS)
      hls.attachMedia(video)
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = MUX_HLS
    }

    return () => {
      hls?.destroy()
      hls = null
    }
  }, [])

  return (
    <video
      ref={videoRef}
      className={`absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover ${flipVertical ? 'scale-y-[-1]' : ''} ${className}`}
      autoPlay
      muted
      loop
      playsInline
      aria-hidden
    />
  )
}
