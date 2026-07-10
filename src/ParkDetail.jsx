import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const API_KEY = import.meta.env.VITE_NPS_API_KEY;

const ParkDetail = () => {
  const { parkCode } = useParams();
  const navigate = useNavigate();
  const [park, setPark] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPark = async () => {
      const response = await fetch(
        `https://developer.nps.gov/api/v1/parks?parkCode=${parkCode}&api_key=${API_KEY}`
      );
      const json = await response.json();
      setPark(json.data[0]);
      setLoading(false);
    };

    fetchPark().catch(console.error);
  }, [parkCode]);

  if (loading) return <div className="detail-loading">Loading park details...</div>;
  if (!park) return <div className="detail-loading">Park not found.</div>;

  return (
    <div className="park-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>← Back to Dashboard</button>

      {park.images && park.images.length > 0 && (
        <img
          src={park.images[0].url}
          alt={park.images[0].altText || park.fullName}
          className="detail-image"
        />
      )}

      <h1 className="detail-title">{park.fullName}</h1>
      <p className="detail-state">📍 {park.states}</p>
      <p className="detail-description">{park.description}</p>

      <div className="detail-grid">
        <div className="detail-card">
          <h3>💵 Entrance Fees</h3>
          {park.entranceFees.length > 0 ? (
            park.entranceFees.map((fee, i) => (
              <div key={i}>
                <p><strong>${fee.cost}</strong> — {fee.title}</p>
                <p className="fee-desc">{fee.description}</p>
              </div>
            ))
          ) : (
            <p>Free admission!</p>
          )}
        </div>

        <div className="detail-card">
          <h3>🎯 Activities ({park.activities.length})</h3>
          <div className="activities-list">
            {park.activities.map((activity, i) => (
              <span key={i} className="activity-tag">{activity.name}</span>
            ))}
          </div>
        </div>

        <div className="detail-card">
          <h3>🕐 Hours</h3>
          {park.operatingHours && park.operatingHours.length > 0 ? (
            <div>
              <p><strong>{park.operatingHours[0].name}</strong></p>
              <p>{park.operatingHours[0].description?.slice(0, 200)}...</p>
            </div>
          ) : (
            <p>Hours vary by season.</p>
          )}
        </div>

        <div className="detail-card">
          <h3>📞 Contact</h3>
          {park.contacts?.phoneNumbers?.length > 0 && (
            <p>📱 {park.contacts.phoneNumbers[0].phoneNumber}</p>
          )}
          {park.contacts?.emailAddresses?.length > 0 && (
            <p>✉️ {park.contacts.emailAddresses[0].emailAddress}</p>
          )}
          <a href={park.url} target="_blank" rel="noreferrer" className="park-link">
            🌐 Official Website →
          </a>
        </div>
      </div>
    </div>
  );
};

export default ParkDetail;