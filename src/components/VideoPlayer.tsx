import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, RotateCcw, Heart, MessageCircle, Share2, MoreVertical, X } from 'lucide-react';

interface Video {
  id: number;
  user: {
    username: string;
    avatar: string;
    isVerified?: boolean;
  };
  caption: string;
  videoUrl: string;
  thumbnail: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
  duration: number;
}

interface VideoPlayerProps {
  video: Video;
  isOpen: boolean;
  onClose: () => void;
  onLike: (videoId: number) => void;
  onNext?: () => void;
  onPrevious?: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  video, 
  isOpen, 
  onClose, 
  onLike,
  onNext,
  onPrevious 
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  }, [isOpen]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const handleEnded = () => {
      setIsPlaying(false);
      if (onNext) onNext();
    };

    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('ended', handleEnded);
    };
  }, [onNext]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = percent * video.duration;
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const showControlsTemporarily = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    controlsTimeoutRef.current = setTimeout(() => {
      setShowControls(false);
    }, 3000);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!isOpen) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
      onMouseMove={showControlsTemporarily}
      onClick={showControlsTemporarily}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className={`absolute top-4 right-4 z-10 p-3 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all ${
          showControls ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <X className="w-6 h-6" />
      </button>

      {/* Video Container */}
      <div className="relative w-full h-full max-w-md mx-auto bg-black">
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={video.thumbnail}
          className="w-full h-full object-cover"
          loop
          playsInline
          onClick={togglePlay}
        />

        {/* Play/Pause Overlay */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={togglePlay}
              className="bg-white/20 backdrop-blur-sm rounded-full p-6 hover:bg-white/30 transition-all"
            >
              <Play className="w-12 h-12 text-white fill-current" />
            </button>
          </div>
        )}

        {/* Progress Bar */}
        <div 
          className={`absolute bottom-20 left-4 right-4 transition-opacity ${
            showControls ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div 
            className="bg-white/30 h-1 rounded-full cursor-pointer"
            onClick={handleSeek}
          >
            <div 
              className="bg-white h-full rounded-full transition-all"
              style={{ width: `${(currentTime / video.duration) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-white text-xs mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(video.duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div 
          className={`absolute bottom-4 left-4 right-4 transition-opacity ${
            showControls ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={togglePlay}
                className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-white" />
                ) : (
                  <Play className="w-5 h-5 text-white fill-current" />
                )}
              </button>
              
              <button
                onClick={toggleMute}
                className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5 text-white" />
                ) : (
                  <Volume2 className="w-5 h-5 text-white" />
                )}
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  if (videoRef.current) {
                    videoRef.current.currentTime = 0;
                    videoRef.current.play();
                  }
                }}
                className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all"
              >
                <RotateCcw className="w-5 h-5 text-white" />
              </button>
              
              <button
                onClick={toggleFullscreen}
                className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-all"
              >
                <Maximize className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Side Actions */}
        <div className="absolute right-4 bottom-32 space-y-4">
          <div className="flex flex-col items-center space-y-2">
            <img 
              src={video.user.avatar} 
              alt="User avatar"
              className="w-12 h-12 rounded-full border-2 border-white"
            />
            <button className="bg-red-500 text-white rounded-full p-1 text-xs font-bold">
              +
            </button>
          </div>

          <button
            onClick={() => onLike(video.id)}
            className={`p-3 rounded-full backdrop-blur-sm transition-all ${
              video.isLiked ? 'bg-red-500/80 text-white' : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <Heart className={`w-6 h-6 ${video.isLiked ? 'fill-current' : ''}`} />
          </button>
          <div className="text-white text-xs text-center font-medium">
            {video.likes.toLocaleString()}
          </div>

          <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all">
            <MessageCircle className="w-6 h-6" />
          </button>
          <div className="text-white text-xs text-center font-medium">
            {video.comments}
          </div>

          <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all">
            <Share2 className="w-6 h-6" />
          </button>
          <div className="text-white text-xs text-center font-medium">
            {video.shares}
          </div>

          <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all">
            <MoreVertical className="w-6 h-6" />
          </button>
        </div>

        {/* Video Info */}
        <div className="absolute bottom-32 left-4 right-20">
          <div className="text-white">
            <div className="flex items-center space-x-2 mb-2">
              <span className="font-bold">@{video.user.username}</span>
              {video.user.isVerified && (
                <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
            </div>
            <p className="text-sm leading-relaxed">{video.caption}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;