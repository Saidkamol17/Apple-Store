import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Welcome.css'; // стили для этой страницы

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-container">
      {/* Декоративные световые переливания в стиле Apple презентаций */}
      <div className="apple-glow glow-1"></div>
      <div className="apple-glow glow-2"></div>

      <div className="welcome-content">
        <div className="apple-logo-big"></div>
        <span className="welcome-badge">Фирменный магазин</span>
        <h1>Добро пожаловать в Apple Store</h1>
        <p className="welcome-subtitle">
          Инновационные технологии, легендарный дизайн и экосистема,<br />которая меняет привычное представление о возможностях.
        </p>

        <div className="welcome-actions">
          <button className="primary-btn" onClick={() => navigate('/equipment')}>
            Войти в каталог <span>→</span>
          </button>
          <button className="secondary-btn" onClick={() => navigate('/news')}>
            Узнать о новинках
          </button>
        </div>
      </div>
    </div>
  );
}