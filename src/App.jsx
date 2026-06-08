// src/App.jsx
import './App.css';
import Navbar from './components/Navbar';
import PlantImage from './components/PlantImage';
import PlantInfo from './components/PlantInfo';

const plantData = {
  name: 'Monstera Deliciosa',
  scientific: 'Monstera deliciosa',
  difficulty: 'easy',
  difficultyLabel: 'Dễ',
  tags: ['Cây Monstera', 'Trầu Bà Lá Xẻ'],
  description:
    'Monstera Deliciosa là loại cây cảnh nội thất phổ biến với lá xẻ độc đáo. Cây dễ trồng, thích hợp cho người mới bắt đầu và có khả năng thanh lọc không khí tốt.',
  image:
    'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=800&q=80',
};

export default function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <Navbar />

      {/* Back button */}
      <div className="page-container">
        <button className="back-btn">
          <i className="bi bi-arrow-left"></i>
          Quay lại
        </button>
      </div>

      {/* Main content */}
      <main className="plant-detail">
        <PlantImage src={plantData.image} alt={plantData.name} />
        <PlantInfo plant={plantData} />
      </main>

      {/* Floating action button */}
      <button className="fab-btn" title="Chat với AI">
        <i className="bi bi-flower2"></i>
      </button>
    </div>
  );
}
