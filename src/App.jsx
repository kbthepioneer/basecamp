import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';
import Dashboard from './Dashboard';
import ParkDetail from './ParkDetail';

const API_KEY = import.meta.env.VITE_NPS_API_KEY;

const MainApp = () => {
  const [park, setPark] = useState(null);
  const [banList, setBanList] = useState(() => {
    const saved = localStorage.getItem('basecamp-banlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('basecamp-history');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('discover');
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem('basecamp-banlist', JSON.stringify(banList));
  }, [banList]);

  useEffect(() => {
    localStorage.setItem('basecamp-history', JSON.stringify(history));
  }, [history]);

  const discoverPark = async () => {
    setLoading(true);
    let validPark = null;

    while (!validPark) {
      const randomStart = Math.floor(Math.random() * 470);
      const response = await fetch(
        `https://developer.nps.gov/api/v1/parks?limit=1&start=${randomStart}&api_key=${API_KEY}`
      );
      const json = await response.json();
      const candidate = json.data[0];

      if (!candidate) continue;

      const isBanned =
        banList.includes(candidate.states) ||
        (candidate.activities[0] && banList.includes(candidate.activities[0].name));

      if (!isBanned && candidate.images && candidate.images.length > 0) {
        validPark = candidate;
      }
    }

    setPark(validPark);
    setHistory((prev) => [...prev, validPark]);
    setLoading(false);
  };

  const toggleBan = (attribute) => {
    if (banList.includes(attribute)) {
      setBanList(banList.filter((item) => item !== attribute));
    } else {
      setBanList([...banList, attribute]);
    }
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const viewHistoryPark = (p) => {
    setPark(p);
  };

  return (
    <div className="App">
      <h1>🏔️ BaseCamp</h1>
      <p>Your journey to discovering America's national parks starts here.</p>

      <div className="nav-tabs">
        <button
          className={`tab-btn ${view === 'discover' ? 'active' : ''}`}
          onClick={() => { setView('discover'); navigate('/'); }}
        >
          🔍 Discover
        </button>
        <button
          className={`tab-btn ${view === 'dashboard' ? 'active' : ''}`}
          onClick={() => { setView('dashboard'); navigate('/'); }}
        >
          📊 Dashboard
        </button>
      </div>

      {view === 'discover' ? (
        <>
          <button className="discover-btn" onClick={discoverPark} disabled={loading}>
            {loading ? "Searching..." : "Discover a Park 🔍"}
          </button>

          <div className="ban-list-container">
            <h3>🚫 Ban List</h3>
            {banList.length === 0 ? (
              <p className="empty-ban">No banned attributes yet. Click a state or activity below to ban it!</p>
            ) : (
              <div className="ban-list">
                {banList.map((item, index) => (
                  <span key={index} className="ban-chip" onClick={() => toggleBan(item)}>
                    {item} ✕
                  </span>
                ))}
              </div>
            )}
          </div>

          {park && (
            <div className="park-card">
              <img
                src={park.images[0].url}
                alt={park.images[0].altText || park.fullName}
                className="park-image"
              />
              <h2>{park.fullName}</h2>
              <p className="park-description">{park.description}</p>
              <div className="attributes">
                <span
                  className={`attribute-chip ${banList.includes(park.states) ? 'banned' : ''}`}
                  onClick={() => toggleBan(park.states)}
                >
                  📍 {park.states}
                </span>
                {park.activities[0] && (
                  <span
                    className={`attribute-chip ${banList.includes(park.activities[0].name) ? 'banned' : ''}`}
                    onClick={() => toggleBan(park.activities[0].name)}
                  >
                    🎯 {park.activities[0].name}
                  </span>
                )}
                <span className="attribute-chip static">
                  💵 {park.entranceFees[0] ? `$${park.entranceFees[0].cost}` : 'Free'}
                </span>
              </div>
              {park.latitude && park.longitude && (
                <a
                  className="map-link"
                  href={`https://www.google.com/maps?q=${park.latitude},${park.longitude}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  🗺️ View on Map
                </a>
              )}
            </div>
          )}

          {history.length > 0 && (
            <div className="history-container">
              <div className="history-header">
                <h3>📜 Your Discovery History ({history.length})</h3>
                <button className="clear-btn" onClick={clearHistory}>Clear</button>
              </div>
              <div className="history-list">
                {history.map((p, index) => (
                  <div key={index} className="history-item" onClick={() => viewHistoryPark(p)}>
                    <img src={p.images[0].url} alt={p.fullName} className="history-thumb" />
                    <p>{p.fullName}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <Dashboard />
      )}
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainApp />} />
        <Route path="/park/:parkCode" element={<ParkDetail />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;