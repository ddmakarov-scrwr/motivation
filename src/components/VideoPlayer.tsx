import type { Video } from "../types/video";

type VideoPlayerProps = {
  video: Video | null;
};

export function VideoPlayer({ video }: VideoPlayerProps) {
  if (!video) {
    return (
      <section className="player-shell">
        <div className="player-empty">
          <p>Select a video</p>
        </div>
      </section>
    );
  }

  return (
    <section className="player-shell" aria-label="Selected motivational video">
      <div className="iframe-frame">
        <iframe
          src={video.videoUrl}
          title={video.title}
          allow="autoplay"
          allowFullScreen
        />
      </div>
      <h2 className="selected-title">{video.title}</h2>
    </section>
  );
}
