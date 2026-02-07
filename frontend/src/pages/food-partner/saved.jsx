import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./saved.css";
import axios from "axios";

function Saved() {
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/food-partner/saved", {
        withCredentials: true,
      })
      .then((res) => setSaved(res.data.saved))
      .catch(console.error);
  }, []);

  return (
    <>
      <div className="saved-page">
        <h3>Saved Videos</h3>

        <div className="saved-grid">
          {saved.map((item) => (
            <div className="saved-card" key={item._id}>
              <video
                src={item.video}
                muted
                loop
                playsInline
                className="saved-video"
              />
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      </div>

      <nav className="bottom-nav">
        <Link to="/home">🏠</Link>
        <Link to="/saved">🔖</Link>
      </nav>
    </>
  );
}

export default Saved;
