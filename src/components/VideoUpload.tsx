import React, { useState, useRef, useCallback } from 'react';
import { Upload, Camera, X, Sparkles, Film, Zap, Wand2, Music, Hash, Type, Palette } from 'lucide-react';

interface VideoUploadProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadComplete: (videoData: any) => void;
}

const VideoUpload: React.FC<VideoUploadProps> = ({ isOpen, onClose, onUploadComplete }) => {
  const [step, setStep] = useState<'select' | 'upload' | 'edit' | 'publish'>('select');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string>('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  
  // Video editing states
  const [caption, setCaption] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [selectedFilter, setSelectedFilter] = useState('none');
  const [isPrivate, setIsPrivate] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const filters = [
    { id: 'none', name: 'Original', preview: '🎬' },
    { id: 'vintage', name: 'Vintage', preview: '📸' },
    { id: 'vibrant', name: 'Vibrant', preview: '🌈' },
    { id: 'noir', name: 'Noir', preview: '🎭' },
    { id: 'warm', name: 'Warm', preview: '🌅' },
    { id: 'cool', name: 'Cool', preview: '❄️' }
  ];

  const suggestedHashtags = ['#viral', '#trending', '#fun', '#creative', '#amazing', '#wow', '#cool', '#epic'];

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0] && files[0].type.startsWith('video/')) {
      handleFileSelect(files[0]);
    }
  }, []);

  const handleFileSelect = (file: File) => {
    if (file.size > 50 * 1024 * 1024) { // 50MB limit
      alert('File size too large! Please select a video under 50MB.');
      return;
    }

    if (file.type.startsWith('video/')) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setVideoPreview(url);
      setStep('edit');
    } else {
      alert('Please select a valid video file.');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setStep('upload');
    
    // Simulate upload progress
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      setUploadProgress(Math.min(progress, 95));
      
      if (progress >= 95) {
        clearInterval(interval);
        setTimeout(() => {
          setUploadProgress(100);
          setTimeout(() => {
            // Create video data object
            const videoData = {
              id: Date.now(),
              user: {
                username: 'you',
                avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
                isVerified: true
              },
              caption: caption || 'Check out my awesome video! 🎬',
              videoUrl: videoPreview,
              thumbnail: videoPreview,
              likes: Math.floor(Math.random() * 1000),
              comments: Math.floor(Math.random() * 100),
              shares: Math.floor(Math.random() * 50),
              isLiked: false,
              duration: 30,
              hashtags: hashtags,
              filter: selectedFilter,
              isPrivate: isPrivate
            };
            
            onUploadComplete(videoData);
            resetForm();
            onClose();
          }, 1000);
        }, 500);
      }
    }, 200);
  };

  const resetForm = () => {
    setStep('select');
    setSelectedFile(null);
    setVideoPreview('');
    setUploadProgress(0);
    setIsUploading(false);
    setCaption('');
    setHashtags([]);
    setSelectedFilter('none');
    setIsPrivate(false);
  };

  const addHashtag = (tag: string) => {
    if (!hashtags.includes(tag)) {
      setHashtags([...hashtags, tag]);
    }
  };

  const removeHashtag = (tag: string) => {
    setHashtags(hashtags.filter(h => h !== tag));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-gray-800 rounded-2xl max-w-2xl w-full mx-4 border border-gray-700 overflow-hidden max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            {step === 'select' && 'Upload Video'}
            {step === 'upload' && 'Uploading...'}
            {step === 'edit' && 'Edit Video'}
            {step === 'publish' && 'Publish Video'}
          </h2>
          <button 
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {/* Step 1: File Selection */}
          {step === 'select' && (
            <>
              <div className="text-center mb-6">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <Film className="w-10 h-10" />
                </div>
                <p className="text-gray-400">Share your creativity with the world!</p>
                <p className="text-sm text-gray-500 mt-2">Max 30 seconds • MP4, MOV, AVI • Up to 50MB</p>
              </div>
              
              {/* Drag and Drop Area */}
              <div 
                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
                  dragActive 
                    ? 'border-purple-500 bg-purple-500/10' 
                    : 'border-gray-600 hover:border-gray-500'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-300 mb-2">Drop your video here</p>
                <p className="text-sm text-gray-500">or click to browse</p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                className="hidden"
              />
              
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button 
                  onClick={() => alert('Camera recording coming soon! 📹')}
                  className="bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-medium transition-all flex items-center justify-center space-x-2"
                >
                  <Camera className="w-5 h-5" />
                  <span>Record Now</span>
                </button>
                
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-gray-700 hover:bg-gray-600 py-3 rounded-xl font-medium transition-all flex items-center justify-center space-x-2"
                >
                  <Upload className="w-5 h-5" />
                  <span>Upload File</span>
                </button>
              </div>
            </>
          )}

          {/* Step 2: Upload Progress */}
          {step === 'upload' && (
            <div className="text-center space-y-4">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
                <Sparkles className="w-10 h-10 animate-spin" />
              </div>
              <h3 className="text-xl font-bold">Processing Your Video...</h3>
              <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-300 ease-out"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-400">{Math.round(uploadProgress)}% complete</p>
              <div className="text-xs text-gray-500">
                ✨ Adding AI magic • 🎵 Optimizing audio • 📱 Creating mobile version
              </div>
            </div>
          )}

          {/* Step 3: Video Editing */}
          {step === 'edit' && videoPreview && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Video Preview */}
                <div className="space-y-4">
                  <div className="relative bg-black rounded-xl overflow-hidden aspect-[9/16] max-w-xs mx-auto">
                    <video
                      ref={videoRef}
                      src={videoPreview}
                      className={`w-full h-full object-cover ${
                        selectedFilter !== 'none' ? `filter-${selectedFilter}` : ''
                      }`}
                      controls
                      muted
                      loop
                    />
                  </div>
                  
                  {/* Filters */}
                  <div>
                    <h4 className="font-medium mb-3 flex items-center">
                      <Palette className="w-4 h-4 mr-2" />
                      Filters
                    </h4>
                    <div className="grid grid-cols-3 gap-2">
                      {filters.map((filter) => (
                        <button
                          key={filter.id}
                          onClick={() => setSelectedFilter(filter.id)}
                          className={`p-3 rounded-lg text-center transition-all ${
                            selectedFilter === filter.id
                              ? 'bg-purple-600 text-white'
                              : 'bg-gray-700 hover:bg-gray-600'
                          }`}
                        >
                          <div className="text-2xl mb-1">{filter.preview}</div>
                          <div className="text-xs">{filter.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Editing Options */}
                <div className="space-y-4">
                  {/* Caption */}
                  <div>
                    <label className="block text-sm font-medium mb-2 flex items-center">
                      <Type className="w-4 h-4 mr-2" />
                      Caption
                    </label>
                    <textarea
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      placeholder="Write a catchy caption..."
                      className="w-full p-3 bg-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                      rows={3}
                      maxLength={150}
                    />
                    <div className="text-xs text-gray-400 mt-1">{caption.length}/150</div>
                  </div>

                  {/* Hashtags */}
                  <div>
                    <label className="block text-sm font-medium mb-2 flex items-center">
                      <Hash className="w-4 h-4 mr-2" />
                      Hashtags
                    </label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {hashtags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm flex items-center"
                        >
                          {tag}
                          <button
                            onClick={() => removeHashtag(tag)}
                            className="ml-2 hover:text-red-300"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {suggestedHashtags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => addHashtag(tag)}
                          className={`px-3 py-1 rounded-full text-sm transition-all ${
                            hashtags.includes(tag)
                              ? 'bg-purple-600 text-white'
                              : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Privacy Settings */}
                  <div>
                    <label className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={isPrivate}
                        onChange={(e) => setIsPrivate(e.target.checked)}
                        className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 rounded focus:ring-purple-500"
                      />
                      <span className="text-sm">Make this video private</span>
                    </label>
                  </div>

                  {/* AI Features */}
                  <div className="bg-gray-700/50 rounded-xl p-4">
                    <h4 className="font-medium mb-2 flex items-center">
                      <Wand2 className="w-4 h-4 mr-2" />
                      AI Features
                    </h4>
                    <div className="space-y-2 text-sm">
                      <button className="w-full text-left p-2 hover:bg-gray-600 rounded-lg transition-all">
                        ✨ Auto-generate captions
                      </button>
                      <button className="w-full text-left p-2 hover:bg-gray-600 rounded-lg transition-all">
                        🎵 Add trending music
                      </button>
                      <button className="w-full text-left p-2 hover:bg-gray-600 rounded-lg transition-all">
                        🔥 Suggest viral hashtags
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <button
                  onClick={() => setStep('select')}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 py-3 rounded-xl font-medium transition-all"
                >
                  Back
                </button>
                <button
                  onClick={handleUpload}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3 rounded-xl font-medium transition-all flex items-center justify-center space-x-2"
                >
                  <Zap className="w-5 h-5" />
                  <span>Publish Video</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoUpload;