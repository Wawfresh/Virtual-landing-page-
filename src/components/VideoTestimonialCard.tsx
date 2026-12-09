import { useRef, useState } from 'react';
import { Maximize2, Volume2, VolumeX } from 'lucide-react';

interface VideoTestimonialCardProps {
  index: number;
  videoSrc: string;
  posterSrc?: string;
}

export function VideoTestimonialCard({
  index,
  videoSrc,
  posterSrc,
}: VideoTestimonialCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {
        // Fallback if browser blocks unmuted play
        el.muted = true;
        setIsMuted(true);
        el.play().catch(() => {});
      });
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (el && el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div className="relative group rounded-2xl overflow-hidden bg-[#0b0b0b] red-card-glow transition-all duration-200 max-w-[290px] sm:max-w-[310px] md:max-w-[295px] mx-auto w-full">
      <div className="relative w-full block bg-[#080808]">
        <video
          ref={videoRef}
          src={`${videoSrc}#t=0.05`}
          poster={posterSrc}
          preload="metadata"
          playsInline
          controls={isPlaying}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          className="w-full h-auto block object-contain"
        />

        {!isPlaying && (
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={`Play Video Testimonial ${index + 1}`}
            className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/15 transition-colors cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full bg-black/65 border border-white/30 flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.8)] backdrop-blur-xs">
              <svg
                viewBox="0 0 24 24"
                className="w-7 h-7 text-white fill-current ml-1"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </button>
        )}

        {isPlaying && (
          <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={handleToggleMute}
              className="p-2 rounded-lg bg-black/75 text-white border border-white/15 hover:bg-black cursor-pointer"
              title={isMuted ? 'Unmute' : 'Mute'}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={handleFullscreen}
              className="p-2 rounded-lg bg-black/75 text-white border border-white/15 hover:bg-black cursor-pointer"
              title="Fullscreen"
              aria-label="Fullscreen video"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
