// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";
// import "./storeProfile.css";

// function StoreProfile() {
//   const { id } = useParams();
//   const [storeProfile, setStoreProfile] = useState(null);
//   const [videos, setvideos] = useState([]);

//   useEffect(() => {
//     axios
//       .get(`http://localhost:3000/api/food-partner/${id}`, {
//         withCredentials: true,
//       })
//       .then((res) => {
//         setStoreProfile(res.data.foodPartner);
//         setvideos(res.data.foodPartner.foodItems);
//       })
//       .catch((err) => {
//         console.error("API error:", err);
//       });
//   }, [id]);

//   return (
//     <div className="profile-page">
//       <div className="profile-card">
//         <div className="profile-top">
//           <div className="profile-avatar"></div>

//           <div className="profile-info">
//             <div className="info-box">{storeProfile?.name}</div>
//             <div className="info-box">{storeProfile?.address}</div>
//           </div>
//         </div>

//         <div className="profile-stats">
//           <div className="stat">
//             <span className="stat-number">
//               {storeProfile?.total_meals}
//             </span>
//             <span className="stat-label">Total Meals</span>
//           </div>

//           <div className="stat">
//             <span className="stat-number">
//               {storeProfile?.customers_served}
//             </span>
//             <span className="stat-label">Customers Served</span>
//           </div>
//         </div>
//       </div>

// <div className="video-grid">
//   {videos.length > 0 ? (
//     videos.map((video, i) => (
//       <div className="video-box" key={video._id || i}>
//         <video
//           src={video.video || ""}
//           muted
//           className="video-player"
//         ></video>
//       </div>
//     ))
//   ) : (
//     Array.from({ length: 9 }).map((_, i) => (
//       <div className="video-box" key={i}>
//         video
//       </div>
//     ))
//   )}
// </div>

//     </div>

//   );
// }
// export default StoreProfile;

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./storeProfile.css";

function StoreProfile() {
  const { id } = useParams();
  const [storeProfile, setStoreProfile] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`, {
        withCredentials: true,
      })
      .then((res) => {
        setStoreProfile(res.data.foodPartner);
        setVideos(res.data.foodPartner.foodItems || []);
      })
      .catch((err) => {
        console.error("API error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  // Get first letter of business name for avatar
  const getAvatarLetter = () => {
    if (!storeProfile?.business_name) return "R";
    return storeProfile.business_name.charAt(0).toUpperCase();
  };

  // Get name to display (fallback to business_name)
  const getDisplayName = () => {
    return storeProfile?.business_name || storeProfile?.name || "Restaurant";
  };

  // Get address to display
  const getDisplayAddress = () => {
    return storeProfile?.address || "Address not available";
  };

  return (
    <div className={`profile-page ${loading ? 'loading' : ''}`}>
      <div className="profile-card">
        <div className="profile-top">
          <div className="profile-avatar">
            {!loading && getAvatarLetter()}
          </div>

          <div className="profile-info">
            <div className="info-box">
              {loading ? "Loading..." : getDisplayName()}
            </div>
            <div className="info-box">
              {loading ? "Loading..." : getDisplayAddress()}
            </div>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat">
            <span className="stat-number">
              {loading ? "0" : (storeProfile?.total_meals || "0")}
            </span>
            <span className="stat-label">Total Meals</span>
          </div>

          <div className="stat">
            <span className="stat-number">
              {loading ? "0" : (storeProfile?.customers_served || "0")}
            </span>
            <span className="stat-label">Customers Served</span>
          </div>
        </div>
      </div>

      <div className="video-grid">
        {loading ? (
          // Loading skeleton for videos
          Array.from({ length: 9 }).map((_, i) => (
            <div className="video-box loading" key={i}></div>
          ))
        ) : videos.length > 0 ? (
          videos.map((video, i) => (
            <div className="video-box" key={video._id || i}>
              <video
                src={video.video || ""}
                muted
                className="video-player"
              ></video>
            </div>
          ))
        ) : (
          // Empty state - show placeholder videos
          Array.from({ length: 9 }).map((_, i) => (
            <div className="video-box" key={i}>
              🎥
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default StoreProfile;

