// import logo from './logo.svg';
// import './App.css';
// import LiveCricketApp from "./components/LiveCricketApp";
    import React, { useState, useEffect } from 'react';


function App() {
  
  // Mock data for live matches
  const [matches, setMatches] = useState([
    {
      id: 1,
      team1: { name: "India", flag: "🇮🇳", score: "284/4", overs: "45.3", color: "#FF6B35" },
      team2: { name: "Australia", flag: "🇦🇺", score: "156/8", overs: "32.1", color: "#FFD23F" },
      status: "Live",
      venue: "Melbourne Cricket Ground",
      matchType: "ODI",
      toss: "India won the toss and chose to bat",
      currentOver: "32.2",
      commentary: "Great fielding effort by Kohli! Australia needs 129 runs from 107 balls.",
      isLive: true,
      runRate: 4.87,
      requiredRate: 7.23
    },
    {
      id: 2,
      team1: { name: "England", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", score: "178/3", overs: "20.0", color: "#1E3A8A" },
      team2: { name: "Pakistan", flag: "🇵🇰", score: "165/6", overs: "20.0", color: "#059669" },
      status: "England won by 13 runs",
      venue: "Lord's Cricket Ground",
      matchType: "T20",
      toss: "Pakistan won the toss and chose to field",
      currentOver: "Completed",
      commentary: "England wins a thrilling T20 match by 13 runs!",
      isLive: false,
      runRate: 8.25,
      requiredRate: 0
    },
    {
      id: 3,
      team1: { name: "South Africa", flag: "🇿🇦", score: "245/7", overs: "50.0", color: "#10B981" },
      team2: { name: "New Zealand", flag: "🇳🇿", score: "98/2", overs: "18.4", color: "#374151" },
      status: "Live",
      venue: "Cape Town Stadium",
      matchType: "ODI",
      toss: "South Africa won the toss and chose to bat",
      currentOver: "18.5",
      commentary: "New Zealand building a solid partnership. Need 148 runs from 188 balls.",
      isLive: true,
      runRate: 5.25,
      requiredRate: 4.72
    }
  ]);

  const [selectedMatch, setSelectedMatch] = useState(matches[0]);
  const [activeTab, setActiveTab] = useState('scorecard');
  const [animatingScore, setAnimatingScore] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Simulate live score updates with animations
  useEffect(() => {
    const interval = setInterval(() => {
      setMatches(prevMatches => 
        prevMatches.map(match => {
          if (match.isLive && Math.random() > 0.6) {
            setAnimatingScore(true);
            setTimeout(() => setAnimatingScore(false), 1000);
            
            const runs = Math.floor(Math.random() * 6) + 1;
            const newScore = parseInt(match.team2.score.split('/')[0]) + runs;
            const wickets = match.team2.score.split('/')[1];
            const newOvers = (parseFloat(match.team2.overs) + 0.1).toFixed(1);
            
            // Add notification for boundaries
            if (runs === 4 || runs === 6) {
              const newNotification = {
                id: Date.now(),
                message: `${runs === 4 ? 'FOUR!' : 'SIX!'} Great shot by the batsman!`,
                type: runs === 4 ? 'four' : 'six',
                timestamp: new Date().toLocaleTimeString()
              };
              setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
            }
            
            return {
              ...match,
              team2: {
                ...match.team2,
                score: `${newScore}/${wickets}`,
                overs: newOvers
              },
              runRate: (newScore / parseFloat(newOvers)).toFixed(2)
            };
          }
          return match;
        })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Auto-remove notifications
  useEffect(() => {
    const timer = setTimeout(() => {
      setNotifications(prev => prev.slice(0, 3));
    }, 5000);
    return () => clearTimeout(timer);
  }, [notifications]);

  // Mock player stats
  const playerStats = {
    batting: [
      { name: "V. Kohli", runs: 72, balls: 58, fours: 8, sixes: 2, sr: 124.14, status: "batting" },
      { name: "R. Sharma", runs: 45, balls: 38, fours: 6, sixes: 1, sr: 118.42, status: "out" },
      { name: "S. Gill", runs: 89, balls: 76, fours: 11, sixes: 3, sr: 117.11, status: "out" },
      { name: "K. Rahul", runs: 34, balls: 41, fours: 3, sixes: 0, sr: 82.93, status: "batting" }
    ],
    bowling: [
      { name: "P. Cummins", overs: 8.3, runs: 42, wickets: 2, economy: 4.94 },
      { name: "M. Starc", overs: 9.0, runs: 38, wickets: 1, economy: 4.22 },
      { name: "A. Zampa", overs: 10.0, runs: 56, wickets: 3, economy: 5.60 },
      { name: "J. Hazlewood", overs: 7.0, runs: 28, wickets: 1, economy: 4.00 }
    ]
  };

  const recentMatches = [
    { teams: "India vs Pakistan", result: "India won by 7 wickets", date: "2 days ago", margin: "7 wickets" },
    { teams: "Australia vs England", result: "England won by 5 runs", date: "5 days ago", margin: "5 runs" },
    { teams: "South Africa vs West Indies", result: "SA won by 42 runs", date: "1 week ago", margin: "42 runs" }
  ];

  const upcomingMatches = [
    { teams: "India vs Sri Lanka", date: "Tomorrow 2:30 PM", venue: "Wankhede Stadium" },
    { teams: "Australia vs Pakistan", date: "Dec 8, 7:00 PM", venue: "Adelaide Oval" },
    { teams: "England vs New Zealand", date: "Dec 10, 3:30 PM", venue: "The Oval" }
  ];

  const WagonWheel = () => (
    <div className="wagon-wheel-container">
      <svg width="200" height="200" viewBox="0 0 200 200" className="wagon-wheel">
        <circle cx="100" cy="100" r="80" fill="none" stroke="#e5e7eb" strokeWidth="2"/>
        <circle cx="100" cy="100" r="40" fill="none" stroke="#e5e7eb" strokeWidth="2"/>
        <line x1="20" y1="100" x2="180" y2="100" stroke="#e5e7eb" strokeWidth="1"/>
        <line x1="100" y1="20" x2="100" y2="180" stroke="#e5e7eb" strokeWidth="1"/>
        <line x1="41.7" y1="41.7" x2="158.3" y2="158.3" stroke="#e5e7eb" strokeWidth="1"/>
        <line x1="158.3" y1="41.7" x2="41.7" y2="158.3" stroke="#e5e7eb" strokeWidth="1"/>
        
        {/* Sample shot lines */}
        <line x1="100" y1="100" x2="140" y2="60" stroke="#10b981" strokeWidth="3" className="shot-line">
          <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite"/>
        </line>
        <line x1="100" y1="100" x2="160" y2="100" stroke="#f59e0b" strokeWidth="3" className="shot-line">
          <animate attributeName="opacity" values="0;1;0" dur="2s" begin="0.5s" repeatCount="indefinite"/>
        </line>
      </svg>
    </div>
  );

  const ManhattanChart = () => (
    <div className="manhattan-chart">
      <div className="chart-bars">
        {[12, 8, 15, 6, 10, 14, 9, 11, 7, 13, 16, 5, 12, 8, 15, 6, 10, 14, 9, 11].map((runs, index) => (
          <div 
            key={index}
            className="chart-bar"
            style={{
              height: `${runs * 6}px`,
              backgroundColor: runs > 12 ? '#ef4444' : runs > 8 ? '#f59e0b' : '#10b981',
              animationDelay: `${index * 0.1}s`
            }}
          ></div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="cricket-app">
      <style jsx>{`
        .cricket-app {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .glass-effect {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
        }

        .match-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }

        .match-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .match-card.active {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.15) 0%, rgba(147, 51, 234, 0.15) 100%);
          border: 2px solid rgba(59, 130, 246, 0.3);
        }

        .live-indicator {
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        .score-animation {
          animation: scoreUpdate 1s ease-out;
        }

        @keyframes scoreUpdate {
          0% { transform: scale(1); color: inherit; }
          50% { transform: scale(1.1); color: #10b981; }
          100% { transform: scale(1); color: inherit; }
        }

        .notification-item {
          animation: slideIn 0.5s ease-out;
          transition: all 0.3s ease;
        }

        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        .notification-four {
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: white;
        }

        .notification-six {
          background: linear-gradient(135deg, #ef4444, #dc2626);
          color: white;
        }

        .tab-content-animated {
          animation: fadeIn 0.3s ease-in-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .player-row {
          transition: all 0.3s ease;
        }

        .player-row:hover {
          background: rgba(59, 130, 246, 0.1);
          transform: translateX(4px);
        }

        .batting-status {
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 10px;
          font-weight: 600;
        }

        .status-batting {
          background: #10b981;
          color: white;
        }

        .status-out {
          background: #ef4444;
          color: white;
        }

        .wagon-wheel-container {
          display: flex;
          justify-content: center;
          margin: 20px 0;
        }

        .shot-line {
          stroke-linecap: round;
        }

        .manhattan-chart {
          height: 150px;
          display: flex;
          align-items: end;
          padding: 10px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          margin: 20px 0;
        }

        .chart-bars {
          display: flex;
          gap: 3px;
          align-items: end;
          width: 100%;
          justify-content: space-between;
        }

        .chart-bar {
          width: 12px;
          border-radius: 2px;
          animation: barGrow 0.8s ease-out forwards;
          transform: scaleY(0);
          transform-origin: bottom;
        }

        @keyframes barGrow {
          to { transform: scaleY(1); }
        }

        .partnership-ring {
          position: relative;
          width: 120px;
          height: 120px;
          margin: 0 auto;
        }

        .partnership-progress {
          stroke-dasharray: 314;
          stroke-dashoffset: 157;
          animation: progressRing 2s ease-out;
        }

        @keyframes progressRing {
          from { stroke-dashoffset: 314; }
          to { stroke-dashoffset: 157; }
        }

        .floating-action-btn {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea, #764ba2);
          border: none;
          color: white;
          font-size: 24px;
          cursor: pointer;
          box-shadow: 0 8px 16px rgba(0,0,0,0.2);
          transition: all 0.3s ease;
          z-index: 1000;
        }

        .floating-action-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 12px 24px rgba(0,0,0,0.3);
        }

        .sidebar-toggle {
          transition: all 0.3s ease;
        }

        .sidebar-collapsed {
          margin-left: -100%;
        }

        @media (max-width: 768px) {
          .sidebar-collapsed {
            margin-left: -100%;
          }
        }

        .run-rate-indicator {
          background: linear-gradient(90deg, #10b981 0%, #f59e0b 50%, #ef4444 100%);
          height: 4px;
          border-radius: 2px;
          position: relative;
          overflow: hidden;
        }

        .run-rate-marker {
          position: absolute;
          top: -2px;
          width: 8px;
          height: 8px;
          background: white;
          border-radius: 50%;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
          transition: left 0.5s ease;
        }

        .commentary-scroll {
          max-height: 400px;
          overflow-y: auto;
          scroll-behavior: smooth;
        }

        .commentary-item {
          transition: all 0.3s ease;
          border-left: 3px solid transparent;
        }

        .commentary-item:hover {
          border-left-color: #3b82f6;
          background: rgba(59, 130, 246, 0.05);
        }
      `}</style>

      {/* Bootstrap CSS */}
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" 
        rel="stylesheet" 
      />

      {/* Notifications */}
      <div className="position-fixed top-0 end-0 p-3" style={{ zIndex: 1100 }}>
        {notifications.map((notification, index) => (
          <div 
            key={notification.id}
            className={`alert notification-item notification-${notification.type} mb-2`}
            style={{ minWidth: '250px' }}
          >
            <strong>{notification.message}</strong>
            <small className="d-block">{notification.timestamp}</small>
          </div>
        ))}
      </div>

      {/* Header */}
      <nav className="navbar navbar-expand-lg glass-effect shadow-lg sticky-top">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold text-white d-flex align-items-center" href="#">
            <span className="me-2" style={{ fontSize: '1.5rem' }}>🏏</span>
            <span className="bg-gradient text-white">CricketLive Pro</span>
          </a>
          <button 
            className="navbar-toggler border-0" 
            type="button"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link text-white fw-medium" href="#live">
                  <span className="live-indicator">🔴</span> Live
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white fw-medium" href="#fixtures">📅 Fixtures</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white fw-medium" href="#results">🏆 Results</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white fw-medium" href="#stats">📊 Stats</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container-fluid mt-4">
        <div className="row">
          {/* Enhanced Sidebar */}
          <div className={`col-lg-3 mb-4 sidebar-toggle ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
            <div className="glass-effect shadow-lg rounded-4 overflow-hidden">
              <div className="bg-gradient p-3" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                <h5 className="text-white mb-0 d-flex align-items-center">
                  <span className="live-indicator me-2">🔴</span>
                  Live Matches
                </h5>
              </div>
              <div className="p-0">
                {matches.map((match) => (
                  <div 
                    key={match.id}
                    className={`match-card p-3 border-bottom ${selectedMatch.id === match.id ? 'active' : ''}`}
                    onClick={() => setSelectedMatch(match)}
                  >
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge rounded-pill" style={{ background: match.team1.color }}>
                        {match.matchType}
                      </span>
                      <span className={`badge rounded-pill ${match.isLive ? 'bg-danger live-indicator' : 'bg-secondary'}`}>
                        {match.status}
                      </span>
                    </div>
                    <div className="small text-white">
                      <div className="d-flex justify-content-between mb-2 align-items-center">
                        <div className="d-flex align-items-center">
                          <span className="me-2">{match.team1.flag}</span>
                          <span>{match.team1.name}</span>
                        </div>
                        <strong className={animatingScore ? 'score-animation' : ''}>
                          {match.team1.score}
                        </strong>
                      </div>
                      <div className="d-flex justify-content-between mb-2 align-items-center">
                        <div className="d-flex align-items-center">
                          <span className="me-2">{match.team2.flag}</span>
                          <span>{match.team2.name}</span>
                        </div>
                        <strong className={animatingScore ? 'score-animation' : ''}>
                          {match.team2.score}
                        </strong>
                      </div>
                      {match.isLive && (
                        <div className="run-rate-indicator mt-2 mb-2">
                          <div 
                            className="run-rate-marker"
                            style={{ left: `${Math.min(match.runRate * 10, 90)}%` }}
                          ></div>
                        </div>
                      )}
                      <div className="text-white-50 small">
                        📍 {match.venue}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Recent Matches */}
            <div className="glass-effect shadow-lg rounded-4 overflow-hidden mt-4">
              <div className="bg-gradient p-3" style={{ background: 'linear-gradient(135deg, #3b82f6, #1e40af)' }}>
                <h6 className="text-white mb-0">📈 Recent Results</h6>
              </div>
              <div className="p-0">
                {recentMatches.map((match, index) => (
                  <div key={index} className="p-3 border-bottom match-card">
                    <div className="small fw-bold text-white">{match.teams}</div>
                    <div className="small text-success mb-1">{match.result}</div>
                    <div className="small text-white-50">{match.date}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Upcoming Matches */}
            <div className="glass-effect shadow-lg rounded-4 overflow-hidden mt-4">
              <div className="bg-gradient p-3" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
                <h6 className="text-white mb-0">⏰ Upcoming Fixtures</h6>
              </div>
              <div className="p-0">
                {upcomingMatches.map((match, index) => (
                  <div key={index} className="p-3 border-bottom match-card">
                    <div className="small fw-bold text-white">{match.teams}</div>
                    <div className="small text-warning mb-1">{match.date}</div>
                    <div className="small text-white-50">📍 {match.venue}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced Main Content */}
          <div className="col-lg-9">
            {/* Enhanced Match Header */}
            <div className="glass-effect shadow-lg rounded-4 mb-4 overflow-hidden">
              <div className="bg-gradient p-4" style={{ background: `linear-gradient(135deg, ${selectedMatch.team1.color}, ${selectedMatch.team2.color})` }}>
                <div className="row align-items-center text-white">
                  <div className="col-md-8">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h3 className="mb-0 fw-bold">
                        {selectedMatch.team1.flag} {selectedMatch.team1.name} vs {selectedMatch.team2.flag} {selectedMatch.team2.name}
                      </h3>
                      <span className={`badge fs-6 px-3 py-2 rounded-pill ${selectedMatch.isLive ? 'bg-danger live-indicator' : 'bg-success'}`}>
                        {selectedMatch.status}
                      </span>
                    </div>
                    <div className="row text-center">
                      <div className="col-6">
                        <h2 className="fw-bold mb-1 score-display">{selectedMatch.team1.score}</h2>
                        <small className="opacity-75">({selectedMatch.team1.overs} overs)</small>
                      </div>
                      <div className="col-6">
                        <h2 className={`fw-bold mb-1 score-display ${animatingScore ? 'score-animation' : ''}`}>
                          {selectedMatch.team2.score}
                        </h2>
                        <small className="opacity-75">({selectedMatch.team2.overs} overs)</small>
                      </div>
                    </div>
                    {selectedMatch.isLive && (
                      <div className="row text-center mt-3">
                        <div className="col-6">
                          <div className="small">Run Rate</div>
                          <div className="fw-bold">{selectedMatch.runRate}</div>
                        </div>
                        <div className="col-6">
                          <div className="small">Required Rate</div>
                          <div className="fw-bold">{selectedMatch.requiredRate}</div>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="col-md-4 text-md-end">
                    <div className="mb-2">
                      <strong>📍 Venue:</strong> {selectedMatch.venue}
                    </div>
                    <div className="mb-2">
                      <strong>🪙 Toss:</strong> {selectedMatch.toss}
                    </div>
                    {selectedMatch.isLive && (
                      <div>
                        <strong>⏱️ Current Over:</strong> {selectedMatch.currentOver}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Live Commentary */}
            {selectedMatch.isLive && (
              <div className="glass-effect shadow-lg rounded-4 mb-4">
                <div className="bg-gradient p-3" style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)' }}>
                  <h6 className="text-white mb-0 d-flex align-items-center">
                    <span className="live-indicator me-2">🔴</span>
                    Live Commentary
                  </h6>
                </div>
                <div className="p-3">
                  <div className="alert alert-light border-0 mb-0 glass-effect">
                    <strong>Over {selectedMatch.currentOver}:</strong> {selectedMatch.commentary}
                  </div>
                </div>
              </div>
            )}

            {/* Enhanced Tabs */}
            <div className="glass-effect shadow-lg rounded-4 mb-4">
              <ul className="nav nav-pills p-3 mb-0" role="tablist">
                {['scorecard', 'commentary', 'stats'].map((tab) => (
                  <li key={tab} className="nav-item me-2">
                    <button 
                      className={`nav-link rounded-pill px-4 fw-medium ${activeTab === tab ? 'active bg-primary text-white' : 'text-white'}`}
                      onClick={() => setActiveTab(tab)}
                      style={{ transition: 'all 0.3s ease' }}
                    >
                      {tab === 'scorecard' && '📊'} 
                      {tab === 'commentary' && '💬'} 
                      {tab === 'stats' && '📈'} 
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Enhanced Tab Content */}
            <div className="tab-content tab-content-animated">
              {activeTab === 'scorecard' && (
                <div className="row">
                  {/* Enhanced Batting Card */}
                  <div className="col-lg-6 mb-4">
                    <div className="glass-effect shadow-lg rounded-4 overflow-hidden">
                      <div className="bg-gradient p-3" style={{ background: 'linear-gradient(135deg, #3b82f6, #1e40af)' }}>
                        <h6 className="text-white mb-0">🏏 Batting - {selectedMatch.team1.name}</h6>
                      </div>
                      <div className="table-responsive">
                        <table className="table table-dark table-hover mb-0">
                          <thead>
                            <tr className="border-bottom border-light">
                              <th className="border-0">Batsman</th>
                              <th className="border-0">R</th>
                              <th className="border-0">B</th>
                              <th className="border-0">4s</th>
                              <th className="border-0">6s</th>
                              <th className="border-0">SR</th>
                            </tr>
                          </thead>
                          <tbody>
                            {playerStats.batting.map((player, index) => (
                              <tr key={index} className="player-row">
                                <td className="border-0">
                                  <div className="d-flex align-items-center">
                                    <span className="fw-bold me-2">{player.name}</span>
                                    <span className={`batting-status ${player.status === 'batting' ? 'status-batting' : 'status-out'}`}>
                                      {player.status}
                                    </span>
                                  </div>
                                </td>
                                <td className="border-0 fw-bold">{player.runs}</td>
                                <td className="border-0">{player.balls}</td>
                                <td className="border-0 text-warning">{player.fours}</td>
                                <td className="border-0 text-danger">{player.sixes}</td>
                                <td className="border-0">{player.sr}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Bowling Card */}
                  <div className="col-lg-6 mb-4">
                    <div className="glass-effect shadow-lg rounded-4 overflow-hidden">
                      <div className="bg-gradient p-3" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                        <h6 className="text-white mb-0">⚾ Bowling - {selectedMatch.team2.name}</h6>
                      </div>
                      <div className="table-responsive">
                        <table className="table table-dark table-hover mb-0">
                          <thead>
                            <tr className="border-bottom border-light">
                              <th className="border-0">Bowler</th>
                              <th className="border-0">O</th>
                              <th className="border-0">R</th>
                              <th className="border-0">W</th>
                              <th className="border-0">Econ</th>
                            </tr>
                          </thead>
                          <tbody>
                            {playerStats.bowling.map((player, index) => (
                              <tr key={index} className="player-row">
                                <td className="border-0 fw-bold">{player.name}</td>
                                <td className="border-0">{player.overs}</td>
                                <td className="border-0">{player.runs}</td>
                                <td className="border-0 text-success fw-bold">{player.wickets}</td>
                                <td className="border-0">{player.economy}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>

                  {/* Wagon Wheel */}
                  <div className="col-lg-6 mb-4">
                    <div className="glass-effect shadow-lg rounded-4 p-4">
                      <h6 className="text-white mb-3 text-center">🎯 Wagon Wheel</h6>
                      <WagonWheel />
                    </div>
                  </div>

                  {/* Manhattan Chart */}
                  <div className="col-lg-6 mb-4">
                    <div className="glass-effect shadow-lg rounded-4 p-4">
                      <h6 className="text-white mb-3 text-center">📊 Manhattan Chart</h6>
                      <ManhattanChart />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'commentary' && (
                <div className="glass-effect shadow-lg rounded-4">
                  <div className="bg-gradient p-3" style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' }}>
                    <h6 className="text-white mb-0">💬 Ball by Ball Commentary</h6>
                  </div>
                  <div className="p-3">
                    <div className="commentary-scroll">
                      {[
                        { over: "32.2", bowler: "Starc", batsman: "Kohli", description: "1 run, back of a length delivery outside off, steered to third man", runs: 1 },
                        { over: "32.1", bowler: "Starc", batsman: "Kohli", description: "FOUR, beautiful shot! Overpitched outside off, driven through covers", runs: 4 },
                        { over: "31.6", bowler: "Cummins", batsman: "Rahul", description: "no run, good length ball on middle, defended back to bowler", runs: 0 },
                        { over: "31.5", bowler: "Cummins", batsman: "Rahul", description: "2 runs, short ball, pulled away to deep square leg", runs: 2 },
                        { over: "31.4", bowler: "Cummins", batsman: "Kohli", description: "1 run, single taken to mid wicket", runs: 1 },
                        { over: "31.3", bowler: "Cummins", batsman: "Kohli", description: "SIX! What a shot! Short ball, pulled over deep square leg", runs: 6 }
                      ].map((ball, index) => (
                        <div key={index} className="commentary-item p-3 rounded-3 mb-2 glass-effect">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <strong className="text-primary">{ball.over}:</strong>
                            <span className={`badge rounded-pill ${
                              ball.runs === 4 ? 'bg-warning' : 
                              ball.runs === 6 ? 'bg-danger' : 
                              ball.runs === 0 ? 'bg-secondary' : 'bg-success'
                            }`}>
                              {ball.runs === 0 ? 'DOT' : ball.runs}
                            </span>
                          </div>
                          <div className="text-white small">
                            <strong>{ball.bowler}</strong> to <strong>{ball.batsman}</strong>, {ball.description}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'stats' && (
                <div className="row">
                  <div className="col-md-4 mb-4">
                    <div className="glass-effect shadow-lg rounded-4 p-4">
                      <h6 className="text-white mb-3 text-center">📈 Match Statistics</h6>
                      <div className="row text-center">
                        <div className="col-6 mb-3">
                          <div className="display-6 text-primary fw-bold">68</div>
                          <small className="text-white-50">Boundaries</small>
                        </div>
                        <div className="col-6 mb-3">
                          <div className="display-6 text-success fw-bold">15</div>
                          <small className="text-white-50">Sixes</small>
                        </div>
                        <div className="col-6 mb-3">
                          <div className="display-6 text-warning fw-bold">89.2%</div>
                          <small className="text-white-50">Strike Rate</small>
                        </div>
                        <div className="col-6 mb-3">
                          <div className="display-6 text-danger fw-bold">12</div>
                          <small className="text-white-50">Wickets</small>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 mb-4">
                    <div className="glass-effect shadow-lg rounded-4 p-4">
                      <h6 className="text-white mb-3 text-center">🤝 Current Partnership</h6>
                      <div className="text-center">
                        <div className="partnership-ring mb-3">
                          <svg width="120" height="120" className="position-absolute">
                            <circle 
                              cx="60" 
                              cy="60" 
                              r="50" 
                              fill="none" 
                              stroke="rgba(255,255,255,0.2)" 
                              strokeWidth="8"
                            />
                            <circle 
                              cx="60" 
                              cy="60" 
                              r="50" 
                              fill="none" 
                              stroke="#10b981" 
                              strokeWidth="8" 
                              className="partnership-progress"
                            />
                          </svg>
                          <div className="position-absolute top-50 start-50 translate-middle text-center">
                            <div className="display-5 fw-bold text-success">89</div>
                            <small className="text-white-50">Runs</small>
                          </div>
                        </div>
                        <div className="small text-white">
                          <div className="mb-1"><strong>Kohli:</strong> 42* (28 balls)</div>
                          <div><strong>Rahul:</strong> 34* (31 balls)</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 mb-4">
                    <div className="glass-effect shadow-lg rounded-4 p-4">
                      <h6 className="text-white mb-3 text-center">🏃‍♂️ Run Rate Comparison</h6>
                      <div className="text-center">
                        <div className="mb-3">
                          <div className="text-white-50 small">Current Run Rate</div>
                          <div className="display-6 text-primary fw-bold">5.84</div>
                        </div>
                        <div className="mb-3">
                          <div className="text-white-50 small">Required Run Rate</div>
                          <div className="display-6 text-warning fw-bold">7.23</div>
                        </div>
                        <div className="progress" style={{ height: '8px' }}>
                          <div 
                            className="progress-bar bg-primary" 
                            style={{ width: '45%' }}
                          ></div>
                          <div 
                            className="progress-bar bg-warning" 
                            style={{ width: '55%' }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button 
        className="floating-action-btn d-lg-none"
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
      >
        ☰
      </button>

      {/* Bootstrap JS */}
      <script 
     src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/js/bootstrap.bundle.min.js" 
      ></script>
    </div>

    );
};

export default App;
