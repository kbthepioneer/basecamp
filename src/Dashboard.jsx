import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Charts from './Charts';

const API_KEY = import.meta.env.VITE_NPS_API_KEY;

const Dashboard = () => {
  const [parks, setParks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [activeChart, setActiveChart] = useState('bar');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchParks = async () => {
      const response = await fetch(
        `https://developer.nps.gov/api/v1/parks?limit=500&api_key=${API_KEY}`
      );
      const json = await response.json();
      setParks(json.data);
      setLoading(false);
    };

    fetchParks().catch(console.error);
  }, []);

  const filteredParks = parks.filter((park) => {
    const matchesSearch = park.fullName.toLowerCase().includes(searchInput.toLowerCase());
    const matchesState = stateFilter === '' || park.states.includes(stateFilter);
    return matchesSearch && matchesState;
  });

  const totalParks = parks.length;
  const freeParks = parks.filter(p =>
    p.entranceFees.length === 0 || p.entranceFees[0]?.cost === '0.0000'
  ).length;
  const uniqueStates = [...new Set(parks.flatMap(p => p.states.split(',')))].sort();
  const avgActivities = parks.length > 0
    ? (parks.reduce((sum, p) => sum + p.activities.length, 0) / parks.length).toFixed(1)
    : 0;

  return (
    <div className="dashboard">
      <h2>🗺️ Park Explorer Dashboard</h2>
      <p>Browse and filter all national parks in one place.</p>

      <div className="stats-container">
        <div className="stat-card">
          <h3>{totalParks}</h3>
          <p>Total Parks</p>
        </div>
        <div className="stat-card">
          <h3>{freeParks}</h3>
          <p>Free Entry Parks</p>
        </div>
        <div className="stat-card">
          <h3>{uniqueStates.length}</h3>
          <p>States Covered</p>
        </div>
        <div className="stat-card">
          <h3>{avgActivities}</h3>
          <p>Avg Activities Per Park</p>
        </div>
      </div>

      <div className="chart-insight">
        <p>🌲 <strong>Did you know?</strong> Over 75% of NPS sites are free to enter! The parks with the most activities tend to be larger wilderness areas. Use the state filter to explore parks near you, or search for a specific park by name.</p>
      </div>

      <div className="chart-toggle">
        <button
          className={`toggle-btn ${activeChart === 'bar' ? 'active' : ''}`}
          onClick={() => setActiveChart('bar')}
        >
          🏆 Activities Chart
        </button>
        <button
          className={`toggle-btn ${activeChart === 'pie' ? 'active' : ''}`}
          onClick={() => setActiveChart('pie')}
        >
          💵 Fee Chart
        </button>
      </div>

      <Charts parks={parks} activeChart={activeChart} />

      <div className="filters-container">
        <input
          type="text"
          placeholder="Search parks by name..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="search-input"
        />
        <select
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          className="state-filter"
        >
          <option value="">All States</option>
          {uniqueStates.map((state) => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="loading-text">Loading parks...</p>
      ) : (
        <div className="table-container">
          <p className="results-count">Showing {filteredParks.length} parks</p>
          <table className="parks-table">
            <thead>
              <tr>
                <th>Park Name</th>
                <th>State(s)</th>
                <th>Entrance Fee</th>
                <th>Activities</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredParks.map((park) => (
                <tr
                  key={park.id}
                  className="clickable-row"
                  onClick={() => navigate(`/park/${park.parkCode}`)}
                >
                  <td className="park-name">{park.fullName}</td>
                  <td>{park.states}</td>
                  <td>
                    {park.entranceFees.length > 0 && park.entranceFees[0].cost !== '0.0000'
                      ? `$${park.entranceFees[0].cost}`
                      : 'Free'}
                  </td>
                  <td>{park.activities.length} activities</td>
                  <td>
                    <a
                      href={park.url}
                      target="_blank"
                      rel="noreferrer"
                      className="park-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Visit →
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;