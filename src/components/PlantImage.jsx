// src/components/PlantImage.jsx
import './PlantImage.css';

export default function PlantImage({ src, alt }) {
  return (
    <div className="plant-image-wrapper">
      <img
        src={src}
        alt={alt}
        onError={(e) => {
          e.target.src =
            'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&q=80';
        }}
      />
    </div>
  );
}
