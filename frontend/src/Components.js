import React, { useState } from 'react';

const Header = ({ currentView, setCurrentView }) => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="social-links">
            <a href="#" className="social-link">
              <svg viewBox="0 0 24 24" className="social-icon">
                <path fill="currentColor" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="social-link">
              <svg viewBox="0 0 24 24" className="social-icon">
                <path fill="currentColor" d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.04-.1z"/>
              </svg>
            </a>
            <a href="#" className="social-link">
              <svg viewBox="0 0 24 24" className="social-icon">
                <path fill="currentColor" d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
            <a href="#" className="social-link">
              <svg viewBox="0 0 24 24" className="social-icon">
                <path fill="currentColor" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.785L12 11.185 21.579 3.82h.785c.904 0 1.636.732 1.636 1.636z"/>
              </svg>
            </a>
          </div>
          
          <div className="logo">
            <h1>blurr</h1>
          </div>
          
          <nav className="nav">
            <button 
              className={`nav-btn ${currentView === 'home' ? 'active' : ''}`}
              onClick={() => setCurrentView('home')}
            >
              Home
            </button>
            <button 
              className={`nav-btn ${currentView === 'discover' ? 'active' : ''}`}
              onClick={() => setCurrentView('discover')}
            >
              Discover
            </button>
            <button 
              className={`nav-btn ${currentView === 'messages' ? 'active' : ''}`}
              onClick={() => setCurrentView('messages')}
            >
              Messages
            </button>
            <button 
              className="cta-btn"
              onClick={() => setCurrentView('discover')}
            >
              Start Connecting
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

const Hero = ({ setCurrentView }) => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h2>Show off</h2>
            <p>
              Show up as yourself. Share what you're into, in 
              and out of the bedroom. Freely express what 
              makes you...you.
            </p>
            <p className="premium-note">
              🎉 <strong>Everything is FREE!</strong> No premium subscriptions, no paywalls. 
              Connect authentically without limits.
            </p>
            <button 
              className="hero-cta"
              onClick={() => setCurrentView('discover')}
            >
              Start Connecting - FREE
            </button>
          </div>
          
          <div className="hero-phone">
            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="profile-preview">
                  <div className="profile-header">
                    <h3>Work & Finances</h3>
                    <div className="profile-stats">
                      <div className="stat">
                        <span className="stat-icon">💰</span>
                        <span>Income $120k/year</span>
                      </div>
                      <div className="stat">
                        <span className="stat-icon">📈</span>
                        <span>Net Worth $145k</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="profile-image">
                    <img 
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop" 
                      alt="Profile"
                      className="profile-img"
                    />
                  </div>
                  
                  <div className="profile-details">
                    <h4>Details</h4>
                    <div className="detail-grid">
                      <div className="detail-item">
                        <span className="detail-label">Body Type</span>
                        <span className="detail-value">Athletic</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Ethnicity</span>
                        <span className="detail-value">Mixed</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Hair Color</span>
                        <span className="detail-value">Black</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Eyes</span>
                        <span className="detail-value">Brown</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Ethnicity</span>
                        <span className="detail-value">Mixed / Multiracial</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProfileCard = ({ profile, isSelected, onClick }) => {
  return (
    <div 
      className={`profile-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="profile-card-image">
        <img src={profile.image} alt={profile.name} />
        <div className="profile-overlay">
          <h3>{profile.name}, {profile.age}</h3>
          <p>{profile.work}</p>
        </div>
      </div>
      
      {isSelected && (
        <div className="profile-expanded">
          <div className="profile-info">
            <div className="info-section">
              <h4>Work & Finances</h4>
              <div className="info-item">
                <span>💰 {profile.income}</span>
              </div>
              <div className="info-item">
                <span>📈 Net Worth: {profile.netWorth}</span>
              </div>
            </div>
            
            <div className="info-section">
              <h4>Details</h4>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Body Type</span>
                  <span className="detail-value">{profile.bodyType}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Ethnicity</span>
                  <span className="detail-value">{profile.ethnicity}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Hair Color</span>
                  <span className="detail-value">{profile.hairColor}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Eyes</span>
                  <span className="detail-value">{profile.eyes}</span>
                </div>
              </div>
            </div>
            
            <div className="info-section">
              <h4>About</h4>
              <p>{profile.bio}</p>
              <div className="interests">
                {profile.interests.map((interest, index) => (
                  <span key={index} className="interest-tag">{interest}</span>
                ))}
              </div>
            </div>
            
            <div className="profile-actions">
              <button className="action-btn pass">Pass</button>
              <button className="action-btn like">❤️ Like</button>
              <button className="action-btn message">💬 Message</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const DiscoverSection = ({ profiles, setSelectedProfile, selectedProfile }) => {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <section className="discover-section">
      <div className="container">
        <div className="discover-header">
          <h2>Discover People Near You</h2>
          <p>All features are completely FREE - no premium required!</p>
          
          <div className="view-controls">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              Grid View
            </button>
            <button 
              className={`view-btn ${viewMode === 'single' ? 'active' : ''}`}
              onClick={() => setViewMode('single')}
            >
              Single View
            </button>
          </div>
        </div>
        
        <div className={`profiles-container ${viewMode}`}>
          {profiles.map(profile => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              isSelected={selectedProfile?.id === profile.id}
              onClick={() => setSelectedProfile(
                selectedProfile?.id === profile.id ? null : profile
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const MessagingSection = ({ messages }) => {
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [newMessage, setNewMessage] = useState('');

  const mockConversation = [
    { sender: 'Alex', message: 'Hey! How was your weekend?', time: '2:30 PM' },
    { sender: 'You', message: 'It was great! Went hiking with friends. How about yours?', time: '2:32 PM' },
    { sender: 'Alex', message: 'Nice! I love hiking too. We should go together sometime 😊', time: '2:35 PM' },
    { sender: 'You', message: 'That sounds amazing! I know some great trails', time: '2:38 PM' }
  ];

  return (
    <section className="messaging-section">
      <div className="container">
        <h2>Messages - All FREE</h2>
        <p>Unlimited messaging without any premium restrictions!</p>
        
        <div className="messaging-container">
          <div className="messages-list">
            <h3>Conversations</h3>
            {messages.map(message => (
              <div 
                key={message.id}
                className={`message-item ${selectedMessage?.id === message.id ? 'active' : ''} ${message.unread ? 'unread' : ''}`}
                onClick={() => setSelectedMessage(message)}
              >
                <img src={message.avatar} alt={message.name} className="message-avatar" />
                <div className="message-content">
                  <div className="message-header">
                    <span className="message-name">{message.name}</span>
                    <span className="message-time">{message.time}</span>
                  </div>
                  <p className="message-preview">{message.lastMessage}</p>
                </div>
                {message.unread && <div className="unread-indicator"></div>}
              </div>
            ))}
          </div>
          
          {selectedMessage && (
            <div className="chat-window">
              <div className="chat-header">
                <img src={selectedMessage.avatar} alt={selectedMessage.name} className="chat-avatar" />
                <h4>{selectedMessage.name}</h4>
              </div>
              
              <div className="chat-messages">
                {mockConversation.map((msg, index) => (
                  <div 
                    key={index} 
                    className={`chat-message ${msg.sender === 'You' ? 'sent' : 'received'}`}
                  >
                    <p>{msg.message}</p>
                    <span className="message-timestamp">{msg.time}</span>
                  </div>
                ))}
              </div>
              
              <div className="chat-input">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="message-input"
                />
                <button className="send-btn">Send</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: '🔍',
      title: 'Advanced Discovery',
      description: 'Find people who match your interests with our smart algorithm - completely FREE!'
    },
    {
      icon: '💬',
      title: 'Unlimited Messaging',
      description: 'Chat with anyone without restrictions. No premium required for messaging.'
    },
    {
      icon: '❤️',
      title: 'Express Yourself',
      description: 'Share your authentic self with detailed profiles and interests.'
    },
    {
      icon: '🌍',
      title: 'Location Based',
      description: 'Connect with people in your area or expand your search radius.'
    },
    {
      icon: '🔒',
      title: 'Privacy First',
      description: 'Your data is secure and you control what you share.'
    },
    {
      icon: '✨',
      title: 'No Premium Walls',
      description: 'Everything that was premium is now FREE. Connect without limits!'
    }
  ];

  return (
    <section className="features-section">
      <div className="container">
        <h2>All Features, Completely FREE</h2>
        <p>Experience everything Blurr has to offer without any premium subscriptions</p>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>blurr</h3>
            <p>Connections redefined. Express yourself freely.</p>
          </div>
          
          <div className="footer-section">
            <h4>Features</h4>
            <ul>
              <li>Discover People</li>
              <li>Unlimited Messaging</li>
              <li>Advanced Search</li>
              <li>Profile Customization</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li>Help Center</li>
              <li>Safety Guidelines</li>
              <li>Community Rules</li>
              <li>Contact Us</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Connect</h4>
            <div className="footer-social">
              <a href="#" className="footer-social-link">Instagram</a>
              <a href="#" className="footer-social-link">TikTok</a>
              <a href="#" className="footer-social-link">Twitter</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Blurr. All rights reserved. All features are FREE!</p>
        </div>
      </div>
    </footer>
  );
};

const Components = {
  Header,
  Hero,
  ProfileCard,
  DiscoverSection,
  MessagingSection,
  FeaturesSection,
  Footer
};

export default Components;