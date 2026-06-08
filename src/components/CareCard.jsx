// src/components/CareCard.jsx
import './CareCard.css';

export default function CareCard({ icon, iconColor, label, value }) {
  return (
    <div className="care-card">
      <div className="care-card-icon" style={{ color: iconColor }}>
        <i className={`bi ${icon}`}></i>
      </div>
      <div className="care-card-info">
        <span className="care-card-label">{label}</span>
        <span className="care-card-value">{value}</span>
      </div>
    </div>
  );
}
