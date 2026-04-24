import { useCallback, useMemo, useState } from "react";
import { SearchBar } from "./components/SearchBar";
import { VideoList } from "./components/VideoList";
import { VideoPlayer } from "./components/VideoPlayer";
import { videos } from "./data/videos";
import type { Video } from "./types/video";

function getRandomVideo(currentVideo?: Video | null): Video | null {
  if (videos.length === 0) {
    return null;
  }

  if (videos.length === 1) {
    return videos[0];
  }

  const availableVideos = currentVideo
    ? videos.filter((video) => video.id !== currentVideo.id)
    : videos;
  const randomIndex = Math.floor(Math.random() * availableVideos.length);

  return availableVideos[randomIndex];
}

function filterVideosByTitle(videoList: Video[], query: string): Video[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return videoList;
  }

  return videoList.filter((video) => video.title.toLowerCase().includes(normalizedQuery));
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(() => getRandomVideo());

  const filteredVideos = useMemo(
    () => filterVideosByTitle(videos, searchQuery),
    [searchQuery],
  );

  const handleRandomVideo = useCallback(() => {
    setSelectedVideo((currentVideo) => getRandomVideo(currentVideo));
  }, []);

  return (
    <main className="app">
      <section className="hero">
        <div>
          <p className="eyebrow">Focused video library</p>
          <h1>Winners don't make excuses</h1>
        </div>
        <button className="random-button" type="button" onClick={handleRandomVideo}>
          Random video
        </button>
      </section>

      <section className="content-grid">
        <div className="player-column">
          <VideoPlayer video={selectedVideo} />
        </div>

        <aside className="library-column" aria-label="Video search and results">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <VideoList
            videos={filteredVideos}
            selectedVideo={selectedVideo}
            onSelectVideo={setSelectedVideo}
            hasSearchQuery={searchQuery.trim().length > 0}
          />
        </aside>
      </section>
    </main>
  );
}
