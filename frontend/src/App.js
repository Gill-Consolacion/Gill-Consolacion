import React, { useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Components from './Components';

const {
  Header,
  Hero,
  ProfileCard,
  DiscoverSection,
  MessagingSection,
  FeaturesSection,
  Footer
} = Components;

const BlurrApp = () => {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProfile, setSelectedProfile] = useState(null);

  const mockProfiles = [
    {
      id: 1,
      name: 'Alex',
      age: 28,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      work: 'Software Engineer',
      income: '$85k/year',
      netWorth: '$45k',
      bodyType: 'Athletic',
      ethnicity: 'Mixed',
      hairColor: 'Brown',
      eyes: 'Hazel',
      interests: ['Travel', 'Photography', 'Hiking'],
      bio: 'Love exploring new places and capturing moments'
    },
    {
      id: 2,
      name: 'Jordan',
      age: 26,
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400',
      work: 'Marketing Manager',
      income: '$72k/year',
      netWorth: '$32k',
      bodyType: 'Slim',
      ethnicity: 'Caucasian',
      hairColor: 'Blonde',
      eyes: 'Blue',
      interests: ['Yoga', 'Reading', 'Coffee'],
      bio: 'Seeking genuine connections and deep conversations'
    },
    {
      id: 3,
      name: 'Sam',
      age: 31,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      work: 'Creative Director',
      income: '$95k/year',
      netWorth: '$67k',
      bodyType: 'Average',
      ethnicity: 'Hispanic',
      hairColor: 'Black',
      eyes: 'Brown',
      interests: ['Art', 'Music', 'Cooking'],
      bio: 'Creative soul looking for someone who appreciates art'
    },
    {
      id: 4,
      name: 'Taylor',
      age: 29,
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      work: 'Data Scientist',
      income: '$105k/year',
      netWorth: '$89k',
      bodyType: 'Curvy',
      ethnicity: 'Asian',
      hairColor: 'Black',
      eyes: 'Dark Brown',
      interests: ['Tech', 'Gaming', 'Fitness'],
      bio: 'Passionate about technology and staying active'
    }
  ];

  const mockMessages = [
    {
      id: 1,
      name: 'Alex',
      lastMessage: 'Hey! How was your weekend?',
      time: '2m ago',
      unread: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
    },
    {
      id: 2,
      name: 'Jordan',
      lastMessage: 'That coffee shop you recommended was amazing!',
      time: '1h ago',
      unread: false,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100'
    },
    {
      id: 3,
      name: 'Sam',
      lastMessage: 'Looking forward to our date tomorrow',
      time: '3h ago',
      unread: true,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100'
    }
  ];

  return (
    <div className="app">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      
      {currentView === 'home' && (
        <>
          <Hero setCurrentView={setCurrentView} />
          <FeaturesSection />
        </>
      )}

      {currentView === 'discover' && (
        <DiscoverSection 
          profiles={mockProfiles}
          setSelectedProfile={setSelectedProfile}
          selectedProfile={selectedProfile}
        />
      )}

      {currentView === 'messages' && (
        <MessagingSection messages={mockMessages} />
      )}

      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BlurrApp />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;