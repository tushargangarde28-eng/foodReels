// import React, { useState } from "react";
// import "./createVideo.css";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// function CreateVideo() {
//   const [videoPreview, setVideoPreview] = useState(null);
//   const [video, setVideoFile] = useState(null);
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");

//   const nevigate = useNavigate();

//   const handleVideoChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setVideoFile(file); 
//       setVideoPreview(URL.createObjectURL(file)); 
//     }
//   };

//   const onSubmit = async (e) => {
//     e.preventDefault();

//     const formData = new FormData();
//     formData.append("name", name);
//     formData.append("description", description);
//     formData.append("video", video);

//     try {
//       const res = await axios.post(
//         "http://localhost:3000/api/food",
//         formData,
//         {
//           withCredentials: true,
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       console.log("Upload success:", res.data);
//       nevigate("/");
//     } catch (error) {
//       console.error("Upload failed:", error);
//     }
//   };

//   return (
//     <div className="create-video-page">
//       <h2 className="page-title">Upload Video</h2>

//       <form className="create-video-form" onSubmit={onSubmit}>
//         <label className="video-upload-card">
//           {videoPreview ? (
//             <video
//               src={videoPreview}
//               controls
//               className="video-preview"
//             />
//           ) : (
//             <div className="video-placeholder">
//               <svg
//                 width="36"
//                 height="36"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="white"
//                 strokeWidth="1.5"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               >
//                 <rect x="3" y="3" width="18" height="18" rx="2" />
//                 <polygon points="10 8 16 12 10 16" />
//               </svg>
//               <p>Tap to upload video</p>
//             </div>
//           )}

//           <input
//             type="file"
//             accept="video/*"
//             hidden
//             onChange={handleVideoChange}
//           />
//         </label>

//         <label className="form-label">
//           Video Name
//           <input
//             type="text"
//             placeholder="Enter video name"
//             className="text-input"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//           />
//         </label>

//         <label className="form-label">
//           Description
//           <textarea
//             rows="3"
//             placeholder="Write short description..."
//             className="text-area"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             required
//           />
//         </label>

//         <button type="submit" className="submit-btn">
//           Upload
//         </button>
//       </form>
//     </div>
//   );
// }
// export default CreateVideo;

import React, { useState, useRef } from "react";
import "./createVideo.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateVideo() {
  const [videoPreview, setVideoPreview] = useState(null);
  const [video, setVideoFile] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 100 * 1024 * 1024) { // 100MB limit
        setError("Video file too large. Maximum size is 100MB");
        return;
      }
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
      setError("");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("video/")) {
      if (file.size > 100 * 1024 * 1024) {
        setError("Video file too large. Maximum size is 100MB");
        return;
      }
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
      setError("");
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    
    if (!video) {
      setError("Please select a video file");
      return;
    }
    
    setUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("video", video);

    try {
      const res = await axios.post(
        "http://localhost:3000/api/food",
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
          onUploadProgress: (progressEvent) => {
            const progress = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            console.log(`Upload progress: ${progress}%`);
          },
        }
      );

      console.log("Upload success:", res.data);
      navigate("/");
    } catch (error) {
      console.error("Upload failed:", error);
      setError(error.response?.data?.message || "Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="create-video-container">
      {/* Header */}
      <div className="upload-header">
        <button 
          className="back-button"
          onClick={() => navigate(-1)}
          type="button"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
        </button>
        <h2 className="page-title">Create New Post</h2>
        <div className="header-placeholder"></div>
      </div>

      {/* Upload Form */}
      <form className="upload-form" onSubmit={onSubmit}>
        {error && (
          <div className="error-message">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Video Upload Area */}
        <div className="video-upload-section">
          <div 
            className={`video-upload-area ${videoPreview ? 'has-video' : ''}`}
            onClick={handleUploadClick}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              hidden
              onChange={handleVideoChange}
            />
            
            {videoPreview ? (
              <div className="video-preview-container">
                <video
                  src={videoPreview}
                  className="video-preview"
                  controls
                  playsInline
                />
                <div className="video-overlay">
                  <button 
                    type="button"
                    className="change-video-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                    </svg>
                    Change Video
                  </button>
                </div>
              </div>
            ) : (
              <div className="upload-placeholder">
                <div className="upload-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                  </svg>
                </div>
                <h3 className="upload-title">Upload Your Video</h3>
                <p className="upload-subtitle">MP4, MOV, AVI up to 100MB</p>
                <button type="button" className="upload-button">
                  Select from device
                </button>
                <p className="upload-hint">or drag and drop here</p>
              </div>
            )}
          </div>

          {/* Upload Info */}
          {video && (
            <div className="video-info">
              <div className="info-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span>Selected: {video.name}</span>
              </div>
              <div className="info-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
                  <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                </svg>
                <span>Size: {(video.size / (1024 * 1024)).toFixed(2)} MB</span>
              </div>
            </div>
          )}
        </div>

        {/* Form Fields */}
        <div className="form-fields">
          <div className="form-group">
            <label className="form-label">
              <span className="label-text">Video Title</span>
              <span className="required">*</span>
            </label>
            <div className="input-wrapper">
              <input
                type="text"
                placeholder="Give your video a catchy title"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={uploading}
              />
              <div className="input-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5 4v3h5.5v12h3V7H19V4z"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              <span className="label-text">Description</span>
              <span className="required">*</span>
            </label>
            <div className="input-wrapper">
              <textarea
                placeholder="Describe your food video, ingredients, cooking process..."
                className="form-textarea"
                rows="4"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                disabled={uploading}
              />
              <div className="textarea-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
                </svg>
              </div>
            </div>
            <div className="char-count">
              {description.length}/500 characters
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="submit-section">
          <button 
            type="submit" 
            className="submit-button"
            disabled={uploading || !video}
          >
            {uploading ? (
              <>
                <div className="button-spinner"></div>
                Uploading...
              </>
            ) : (
              <>
                <svg className="button-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16h6v-6h4l-7-7-7 7h4v6zm3-10.17L14.17 8H13v6h-2V8H9.83L12 5.83zM5 18h14v2H5z"/>
                </svg>
                Publish Video
              </>
            )}
          </button>
          
          <p className="upload-note">
            Your video will be visible to all users after processing.
          </p>
        </div>
      </form>
    </div>
  );
}

export default CreateVideo;