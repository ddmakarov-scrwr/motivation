import type { Video } from "../types/video";
import { VideoCard } from "./VideoCard";

type VideoListProps = {
  videos: Video[];
  selectedVideo: Video | null;
  onSelectVideo: (video: Video) => void;
  hasSearchQuery: boolean;
};

export function VideoList({
  videos,
  selectedVideo,
  onSelectVideo,
  hasSearchQuery,
}: VideoListProps) {
  if (videos.length === 0) {
    return (
      <div className="empty-state">
        <p>No videos found</p>
        <span>Try another athlete or phrase from the title.</span>
      </div>
    );
  }

  return (
    <section className="video-list" aria-label={hasSearchQuery ? "Search results" : "All videos"}>
      <div className="list-header">
        <h2>{hasSearchQuery ? "Search results" : "Video library"}</h2>
        <span>{videos.length}</span>
      </div>
      <div className="video-list-grid">
        {videos.map((video) => (
          <VideoCard
            key={video.id}
            video={video}
            isSelected={selectedVideo?.id === video.id}
            onSelect={onSelectVideo}
          />
        ))}
      </div>
    </section>
  );
}
