import React from 'react';
import { Link } from 'react-router-dom';

const TrainCard = ({ train }) => {
  return (
    <div className="train-container">
      <div className="train-info">
        <h3 className="train-number">Потяг {train.number}</h3>
        <p className="train-route">
          <strong>Маршрут:</strong> {train.departureCity} — {train.arrivalCity}
        </p>
        <p>
          <strong>Відправлення:</strong> {new Date(train.departureTime).toLocaleString('uk-UA')}
        </p>
        <p>
          <strong>Час у дорозі:</strong> {train.duration}
        </p>
      </div>

      <div>
        <Link to={`/booking/${train.id}`}>
        <button className="counter">Вибрати місця</button>
        </Link>
      </div>

    </div>
  );
};

export default TrainCard;