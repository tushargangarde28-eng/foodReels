import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./home.css";

function Home() {
  const [videos, setVideos] = useState([]);
  const [saved, setSaved] = useState([]);
  const [liked, setLiked] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/food", { withCredentials: true })
      .then((res) => setVideos(res.data.food));
  }, []);

  const toggleSave = (id) => {
    setSaved((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  async function videoLike(item) {
    const response = await axios.post(
      "http://localhost:3000/api/food/like", 
      { foodId: item._id }, 
      { withCredentials: true }
    );

    if (response.data.like) {
      setLiked(prev => [...prev, item._id]);
      setVideos((prev) => prev.map((v) => (v._id === item._id ? { ...v, likeCount: v.likeCount + 1 } : v)));
    } else {
      setLiked(prev => prev.filter(v => v !== item._id));
      setVideos((prev) => prev.map((v) => (v._id === item._id ? { ...v, likeCount: v.likeCount - 1 } : v)));
    }
  }

  async function savevide(item) {
    const response = await axios.post(
      "http://localhost:3000/api/food/save", 
      { foodId: item._id }, 
      { withCredentials: true }
    );

    if (response.data.save) {
      setSaved(prev => [...prev, item._id]);
      setVideos((prev) => prev.map((v) => (v._id === item._id ? { ...v, saveCount: v.saveCount + 1 } : v)));
    } else {
      setSaved(prev => prev.filter(v => v !== item._id));
      setVideos((prev) => prev.map((v) => (v._id === item._id ? { ...v, saveCount: v.saveCount - 1 } : v)));
    }
  }

  const formatCount = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num;
  };

  return (
    <>
      <div className="reels-container">
        {videos.map((video) => (
          <div className="reel" key={video._id}>
            <video
              src={video.video}
              className="reel-video"
              autoPlay
              loop
              muted
              playsInline
            />

            <div className="action-bar">
              <button 
                onClick={() => videoLike(video)} 
                className={`icon-btn ${liked.includes(video._id) ? 'liked' : ''}`}
              >
                <div className="icon-wrapper">
                  {liked.includes(video._id) ? (
                    <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  ) : (
                    <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  )}
                </div>
                <span className="count">{formatCount(video.likeCount)}</span>
              </button>

              <button
                className={`icon-btn ${saved.includes(video._id) ? 'saved' : ''}`}
                onClick={() => savevide(video)}
              >
                <div className="icon-wrapper">
                  {saved.includes(video._id) ? (
                    <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
                    </svg>
                  ) : (
                    <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z"/>
                    </svg>
                  )}
                </div>
                <span className="count">{formatCount(video.saveCount)}</span>
              </button>
            </div>

            {/* Bottom overlay */}
            <div className="reel-overlay">
              <p className="reel-description">{video.description}</p>
              <Link
                className="visit-btn"
                to={"/food-partner/" + video.foodParter}
              >
                <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                </svg>
                Visit store
              </Link>
            </div>
          </div>
        ))}
      </div>

      <nav className="bottom-nav">
        <Link to="/home" className="nav-item active">
          <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
          </svg>
          <span className="nav-label">Home</span>
        </Link>
        <Link to="/saved" className="nav-item">
          <svg className="nav-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z"/>
          </svg>
          <span className="nav-label">Saved</span>
        </Link>
      </nav>
    </>
  );
}

export default Home;