
import React from "react";
import { useNavigate } from "react-router-dom";
import "./dashboard.css";

function RoleSelect() {
  const navigate = useNavigate();

  return (
    <div className="role-page">
     <div className="gradient-background"></div>
      
      <div className="floating-element burger">🍔</div>
      <div className="floating-element pizza">🍕</div>
      <div className="floating-element taco">🌮</div>
      <div className="floating-element sushi">🍣</div>
      <div className="floating-element coffee">☕</div>
      <div className="floating-element donut">🍩</div>

      {/* Content Container */}
      <div className="role-content">
        {/* Logo and Branding */}
        <div className="brand-section">
          <div className="logo-animation">
            <span className="logo-icon">🍔</span>
            <div className="logo-pulse"></div>
          </div>
          <h1 className="app-title">
            Food<span className="highlight">Reels</span>
          </h1>
          <p className="tagline">
            Where food stories come to life
          </p>
        </div>

        {/* Main Heading */}
        <div className="welcome-section">
          <h2 className="welcome-title">
            Welcome to FoodReels
          </h2>
          <p className="welcome-subtitle">
            Choose your experience to begin
          </p>
        </div>

        {/* Role Cards */}
        <div className="role-cards-container">
          {/* User Card */}
          <div 
            className="role-card user-card"
            onClick={() => navigate("/user/login")}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && navigate("/user/login")}
          >
            <div className="card-decoration">
              <div className="card-gradient user-gradient"></div>
              <div className="card-icon-container">
                <span className="card-icon">👤</span>
                <div className="icon-glow"></div>
              </div>
            </div>
            
            <div className="card-content">
              <h3 className="card-title">Food Explorer</h3>
              <p className="card-description">
                Discover amazing food videos, find local restaurants, and order your favorite dishes
              </p>
              
              <div className="card-features">
                <span className="feature-tag">🎬 Watch Reels</span>
                <span className="feature-tag">📍 Find Stores</span>
                {/* <span className="feature-tag">🛒 Order Food</span> */}
              </div>
              
              <div className="card-stats">
                <div className="stat">
                  <span className="stat-number">10K+</span>
                  <span className="stat-label">Food Videos</span>
                </div>
                <div className="stat">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Restaurants</span>
                </div>
              </div>
              
              <button className="select-btn user-btn">
                Enter as User
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>

          <div 
            className="role-card partner-card"
            onClick={() => navigate("/foodpartner/login")}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && navigate("/foodpartner/login")}
          >
            <div className="card-decoration">
              <div className="card-gradient partner-gradient"></div>
              <div className="card-icon-container">
                <span className="card-icon">🏪</span>
                <div className="icon-glow"></div>
              </div>
            </div>
            
            <div className="card-content">
              <h3 className="card-title">Food Partner</h3>
              <p className="card-description">
                Showcase your restaurant, upload food videos, and grow your business with FoodReels
              </p>
              
              <div className="card-features">
                <span className="feature-tag">📱 Upload Videos</span>
                <span className="feature-tag">📈 Track Analytics</span>
                <span className="feature-tag">💰 Boost Sales</span>
              </div>
              
              <div className="card-stats">
                <div className="stat">
                  <span className="stat-number">40%</span>
                  <span className="stat-label">Avg. Growth</span>
                </div>
                <div className="stat">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Support</span>
                </div>
              </div>
              
              <button className="select-btn partner-btn">
                Partner Dashboard
                <span className="btn-arrow">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="bottom-info">
          <p className="help-text">
            Not sure which to choose? 
            <span className="help-link"> Learn more about our platform</span>
          </p>
          <div className="app-badges">
            <span className="badge">🔥 Trending Now</span>
            <span className="badge">⭐ 4.8/5 Rating</span>
            <span className="badge">📍 100+ Cities</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoleSelect;
