import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, Play, MoreHorizontal } from 'lucide-react';

interface Video {
  id: number;
  user: {
    username: string;
    avatar: string;
  };
  caption: string;
  thumbnail: string;
  likes: number;
  comments: number;
  shares: number;
  isLiked: boolean;
}

interface VideoCardProps {
  video: Video;
  onLike: (videoId: number) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onLike }) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="group cursor-pointer relative">
      <div className="relative bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-purple-500 transition-all transform hover:scale-[1.02]">
        {/* Video Thumbnail */}
        <div className="relative aspect-[9/16] overflow-hidden">
          <img 
            src={video.thumbnail} 
            alt="Video thumbnail"
            className="w-full h-full object-cover transition-transform group-hover:scale-110"
          />
          
          {/* Play button overlay */}
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="bg-black/50 backdrop-blur-sm rounded-full p-4">
              <Play className="w-12 h-12 text-white drop-shadow-lg fill-current" />
            </div>
          </div>
          
          {/* Duration badge */}
          <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-white text-sm font-medium">
            0:{Math.floor(Math.random() * 30 + 10)}
          </div>
          
          {/* User info overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center space-x-3 mb-3">
              <img 
                src={video.user.avatar} 
                alt="Avatar"
                className="w-10 h-10 rounded-full border-2 border-white shadow-lg"
              />
              <div className="flex-1">
                <span className="font-semibold text-white drop-shadow-lg text-sm">
                  {video.user.username}
                </span>
                <div className="flex items-center space-x-1 mt-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-green-400 text-xs">Live</span>
                </div>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu(!showMenu);
                }}
                className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-all"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
            <p className="text-white text-sm drop-shadow-lg line-clamp-2 leading-relaxed">
              {video.caption}
            </p>
          </div>
        </div>
        
        {/* Action buttons */}
        <div className="p-4 bg-gradient-to-t from-gray-800 to-transparent">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onLike(video.id);
                }}
                className={`flex items-center space-x-2 transition-all group/like ${
                  video.isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                }`}
              >
                <div className="relative">
                  <Heart className={`w-5 h-5 transition-all ${video.isLiked ? 'fill-current scale-110' : 'group-hover/like:scale-110'}`} />
                  {video.isLiked && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                  )}
                </div>
                <span className="text-sm font-medium">{video.likes.toLocaleString()}</span>
              </button>
              
              <button className="flex items-center space-x-2 text-gray-400 hover:text-blue-500 transition-all group/comment">
                <MessageCircle className="w-5 h-5 group-hover/comment:scale-110 transition-transform" />
                <span className="text-sm font-medium">{video.comments}</span>
              </button>
              
              <button className="flex items-center space-x-2 text-gray-400 hover:text-green-500 transition-all group/share">
                <Share2 className="w-5 h-5 group-hover/share:scale-110 transition-transform" />
                <span className="text-sm font-medium">{video.shares}</span>
              </button>
            </div>
            
            <button className="p-2 text-gray-400 hover:text-yellow-500 hover:bg-gray-700 rounded-full transition-all">
              <Bookmark className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Context Menu */}
      {showMenu && (
        <div className="absolute top-4 right-4 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl z-10 overflow-hidden">
          <button className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors">
            Share Video
          </button>
          <button className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors">
            Save to Watch Later
          </button>
          <button className="block w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 transition-colors">
            Report
          </button>
          <button 
            onClick={() => setShowMenu(false)}
            className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-gray-700 transition-colors"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
};

export default VideoCard;