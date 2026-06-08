// src/components/PlantInfo.jsx
import './PlantInfo.css';
import CareCard from './CareCard';

const careData = [
  {
    icon: 'bi-droplet',
    iconColor: '#3b82f6',
    label: 'Tưới nước',
    value: '7-10 ngày/lần',
  },
  {
    icon: 'bi-brightness-high',
    iconColor: '#f59e0b',
    label: 'Ánh sáng',
    value: 'Ánh sáng gián tiếp',
  },
  {
    icon: 'bi-thermometer-half',
    iconColor: '#ef4444',
    label: 'Nhiệt độ',
    value: '21-25°C',
  },
  {
    icon: 'bi-wind',
    iconColor: '#6b7280',
    label: 'Độ ẩm',
    value: '60-80%',
  },
];

export default function PlantInfo({ plant }) {
  return (
    <div className="plant-info">
      {/* Difficulty */}
      <span className={`difficulty-badge ${plant.difficulty}`}>
        {plant.difficultyLabel}
      </span>

      {/* Name */}
      <h1 className="plant-name">{plant.name}</h1>
      <p className="plant-scientific">{plant.scientific}</p>

      {/* Tags */}
      <div className="plant-tags">
        {plant.tags.map((tag) => (
          <span key={tag} className="plant-tag">
            {tag}
          </span>
        ))}
      </div>

      {/* Description */}
      <p className="plant-description">{plant.description}</p>

      {/* Care cards */}
      <div className="care-grid">
        {careData.map((card) => (
          <CareCard
            key={card.label}
            icon={card.icon}
            iconColor={card.iconColor}
            label={card.label}
            value={card.value}
          />
        ))}
      </div>
    </div>
  );
}
