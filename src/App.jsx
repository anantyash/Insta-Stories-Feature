import React, { useState } from "react";
import storiesData from "./assets/storiesData";
import { View } from "lucide-react";
import ViewStory from "./components/viewStory";

function App() {
  const [showStory, setShowStory] = useState(false);
  const [selectedStory, setSelectedStory] = useState(null);

  // Handle opening a specific story
  const handleStoryClick = (story) => {
    setSelectedStory(story);
    setShowStory(true);
  };
  return (
    <>
      <div className="p-5 text-3xl font-semibold border-b border-gray-300">
        <h2>Instagram Stories</h2>
      </div>
      <div className="flex gap-2 scrollbar-hide px-6 p-4 w-screen overflow-x-scroll border-b border-gray-300 shadow-lg">
        {/* Story rings */}
        {storiesData.map((story) => (
          <div
            onClick={() => handleStoryClick(story)}
            key={story.id}
            className=" w-16 h-16 flex-shrink-0 p-[2px] border-2 border-green-500 rounded-full cursor-pointer object-cover"
          >
            <img
              src={story.avatar}
              alt={story.username}
              className="w-full h-full rounded-full object-cover object-center"
            />
          </div>
        ))}

        {/* Story overlay - render only once, outside the map */}
        {showStory && selectedStory && (
          <ViewStory
            user={selectedStory} // Pass the full user object, not just username
            stories={selectedStory.stories}
            initialStoryIndex={0}
            onClose={() => {
              setShowStory(false);
              setSelectedStory(null);
            }}
            onNext={() => {
              // Find next user in storiesData array
              const currentIndex = storiesData.findIndex(
                (s) => s.id === selectedStory.id
              );
              const nextIndex = currentIndex + 1;

              if (nextIndex < storiesData.length) {
                setSelectedStory(storiesData[nextIndex]);
              } else {
                // No more stories, close overlay
                setShowStory(false);
                setSelectedStory(null);
              }
            }}
            onPrevious={() => {
              // Find previous user in storiesData array
              const currentIndex = storiesData.findIndex(
                (s) => s.id === selectedStory.id
              );
              const prevIndex = currentIndex - 1;

              if (prevIndex >= 0) {
                setSelectedStory(storiesData[prevIndex]);
              } else {
                // No previous stories, close overlay
                setShowStory(false);
                setSelectedStory(null);
              }
            }}
          />
        )}

        <style jsx>{`
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </div>
    </>
  );
}

export default App;
