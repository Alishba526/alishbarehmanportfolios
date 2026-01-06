import React, { useState, useRef } from 'react';
import { PlusCircle, Upload, Camera, X, Sparkles } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose }) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = (file: File) => {
    setIsUploading(true);
    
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
            setIsUploading(false);
            setUploadProgress(0);
            onClose();
            // Show success message
            alert('Video uploaded successfully! 🎉');
          }, 500);
        }, 500);
      }
    }, 200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="bg-gray-800 rounded-2xl max-w-md w-full mx-4 border border-gray-700 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Upload Video
          </h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {isUploading ? (
            <div className="text-center space-y-4">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
                <Sparkles className="w-10 h-10 animate-spin" />
              </div>
              <h3 className="text-xl font-bold">Uploading Your Video...</h3>
              <div className="bg-gray-700 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-300 ease-out"
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-400">{Math.round(uploadProgress)}% complete</p>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                  <PlusCircle className="w-10 h-10" />
                </div>
                <p className="text-gray-400">Share your creativity with the world!</p>
                <p className="text-sm text-gray-500 mt-2">Max 30 seconds • MP4, MOV, AVI</p>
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
                onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
                className="hidden"
              />
              
              <div className="space-y-3 mt-6">
                <button 
                  onClick={() => alert('Camera recording coming soon! 📹')}
                  className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-medium transition-all flex items-center justify-center space-x-2"
                >
                  <Camera className="w-5 h-5" />
                  <span>Record Now</span>
                </button>
                
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full bg-gray-700 hover:bg-gray-600 py-3 rounded-xl font-medium transition-all flex items-center justify-center space-x-2"
                >
                  <Upload className="w-5 h-5" />
                  <span>Upload from Gallery</span>
                </button>
              </div>

              {/* Features */}
              <div className="mt-6 p-4 bg-gray-700/50 rounded-xl">
                <h4 className="font-medium mb-2">✨ AI Features Available:</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Auto-generated captions</li>
                  <li>• Smart hashtag suggestions</li>
                  <li>• Background music recommendations</li>
                  <li>• Viral moment detection</li>
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadModal;