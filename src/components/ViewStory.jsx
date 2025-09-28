import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  Heart,
  Send,
  MoreHorizontal,
  Volume2,
  VolumeX,
  Play,
  Pause,
  X,
} from "lucide-react";

const ViewStory = ({
  user,
  stories,
  initialStoryIndex = 0,
  onClose,
  onNext,
  onPrevious,
}) => {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(initialStoryIndex);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [message, setMessage] = useState("");
  const [showReactionHeart, setShowReactionHeart] = useState(false);

  const currentStory = stories[currentStoryIndex];
  const totalStories = stories.length;

  // Auto-advance stories
  useEffect(() => {
    if (!isPaused && currentStory) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            handleNextStory();
            return 0;
          }
          return prev + 100 / (currentStory.duration / 100);
        });
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isPaused, currentStoryIndex, currentStory]);

  // Reset progress when story changes
  useEffect(() => {
    setProgress(0);
    setIsLiked(false);
    setMessage("");
  }, [currentStoryIndex]);

  const handleNextStory = () => {
    if (currentStoryIndex < totalStories - 1) {
      setCurrentStoryIndex((prev) => prev + 1);
    } else {
      // Move to next user or close if no more users
      if (onNext) {
        onNext();
      } else {
        onClose();
      }
    }
  };

  const handlePrevStory = () => {
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex((prev) => prev - 1);
    } else {
      // Move to previous user
      if (onPrevious) {
        onPrevious();
      }
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setShowReactionHeart(true);
    setTimeout(() => setShowReactionHeart(false), 1000);
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      console.log("Sending message:", message, "to", user.username);
      setMessage("");
      // Here you would typically send the message to your backend
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  // Handle touch/mouse events for pausing
  const handlePressStart = () => {
    setIsPaused(true);
  };

  const handlePressEnd = () => {
    setIsPaused(false);
  };

  // Double tap to like
  const handleDoubleTap = (e) => {
    e.preventDefault();
    handleLike();
  };

  if (!user || !stories || stories.length === 0) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      {/* Story Container */}
      <div className="relative w-full max-w-sm h-full bg-black overflow-hidden">
        {/* Progress Bars */}
        <div className="absolute top-4 left-0 right-0 flex space-x-1 px-4 z-30">
          {stories.map((_, index) => (
            <div
              key={index}
              className="flex-1 h-0.5 bg-white bg-opacity-30 rounded-full overflow-hidden"
            >
              <div
                className="h-full bg-white transition-all duration-100 ease-linear rounded-full"
                style={{
                  width:
                    index < currentStoryIndex
                      ? "100%"
                      : index === currentStoryIndex
                      ? `${progress}%`
                      : "0%",
                }}
              />
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute bg-black/50 top-8 left-0 right-0 flex items-center justify-between px-4 z-30">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.username}
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-semibold text-sm">
                {user.username}
              </span>
              <span className="text-white text-opacity-70 text-xs">
                {currentStory.timestamp}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="text-white hover:text-gray-300 transition-colors"
            >
              {isPaused ? (
                <Play className="w-6 h-6" />
              ) : (
                <Pause className="w-6 h-6" />
              )}
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="text-white hover:text-gray-300 transition-colors"
            >
              {isMuted ? (
                <VolumeX className="w-6 h-6" />
              ) : (
                <Volume2 className="w-6 h-6" />
              )}
            </button>

            <button className="text-white hover:text-gray-300 transition-colors">
              <MoreHorizontal className="w-6 h-6" />
            </button>

            <button
              onClick={onClose}
              className="text-white hover:text-gray-300 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Story Content */}
        <div className="relative w-full h-full">
          <img
            src={currentStory.content}
            alt={`Story by ${user.username}`}
            className="w-full h-full object-cover"
            onDoubleClick={handleDoubleTap}
            onMouseDown={handlePressStart}
            onMouseUp={handlePressEnd}
            onTouchStart={handlePressStart}
            onTouchEnd={handlePressEnd}
            draggable={false}
          />

          {/* Reaction Heart Animation */}
          {showReactionHeart && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Heart
                className="w-16 h-16 text-red-500 fill-current animate-ping"
                style={{
                  animation: "heartPulse 1s ease-out",
                }}
              />
            </div>
          )}
        </div>

        {/* Navigation Areas (Invisible tap areas) */}
        <div className="absolute inset-0 flex z-20">
          {/* Previous Story Area */}
          <div
            className="w-1/3 h-full cursor-pointer flex items-center justify-start pl-4"
            onClick={handlePrevStory}
          >
            <div className="opacity-0 hover:opacity-20  w-full h-full flex items-center justify-start pl-4 transition-opacity">
              <ChevronLeft className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Middle Area (Double tap to like) */}
          <div
            className="w-1/3 h-full cursor-pointer"
            onDoubleClick={handleDoubleTap}
          />

          {/* Next Story Area */}
          <div
            className="w-1/3 h-full cursor-pointer flex items-center justify-end pr-4"
            onClick={handleNextStory}
          >
            <div className="opacity-0 hover:opacity-20 w-full h-full flex items-center justify-end pr-4 transition-opacity">
              <div className="rotate-180">
                <ChevronLeft className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-6 left-0 right-0 px-4 z-30">
          <div className="flex items-center space-x-3">
            {/* Message Input */}
            <div className="flex-1 relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={`Message ${user.username}...`}
                className="w-full bg-black/50 border border-white border-opacity-50 rounded-full px-4 py-2 text-white placeholder-white placeholder-opacity-70 focus:outline-none focus:border-opacity-100 transition-all"
              />
            </div>

            {/* Like Button */}
            <button
              onClick={handleLike}
              className={`p-2 rounded-full transition-all duration-200 ${
                isLiked
                  ? "text-red-500 scale-110"
                  : "text-white hover:text-red-400 hover:scale-105"
              }`}
            >
              <Heart className={`w-7 h-7 ${isLiked ? "fill-current" : ""}`} />
            </button>

            {/* Send Button */}
            <button
              onClick={handleSendMessage}
              className={`p-2 rounded-full transition-all duration-200 ${
                message.trim()
                  ? "text-blue-400 hover:text-blue-300 hover:scale-105"
                  : "text-white hover:text-gray-300"
              }`}
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Pause Indicator */}
        {isPaused && (
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center z-20">
            <div className="bg-black bg-opacity-50 rounded-full p-3">
              <Pause className="w-8 h-8 text-white" />
            </div>
          </div>
        )}
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes heartPulse {
          0% {
            transform: scale(0.8);
            opacity: 1;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.7;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default ViewStory;
