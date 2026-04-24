import type { Video } from "../types/video";

type VideoCardProps = {
  video: Video;
  isSelected: boolean;
  onSelect: (video: Video) => void;
};

export function VideoCard({ video, isSelected, onSelect }: VideoCardProps) {
  return (
    <button
      className={`video-card${isSelected ? " is-selected" : ""}`}
      type="button"
      onClick={() => onSelect(video)}
      aria-pressed={isSelected}
    >
      <span className="video-card-marker" aria-hidden="true" />
      <span className="video-card-title">{video.title}</span>
    </button>
  );
}
