import React, { useState } from 'react';
import './TouristDestination.css';
import kapadokyaImage from './images/kapadokya.jpg'; // Your local image file

const TouristDestination = () => {
  const [nights, setNights] = useState(1);
  const pricePerNight = 100; // Example price per night

  const handleNightsChange = (event) => {
    setNights(event.target.value);
  };

  const totalPrice = nights * pricePerNight;

  return (
    <div className="destination-container">
      <img
        src={kapadokyaImage}
        alt="Kapadokya"
        className="destination-image"
      />
      <h1>Kapadokya, Turkey</h1>
      <p className="description">
        Discover the unique landscapes, hot air balloon rides, and rich history.
      </p>
      <div className="pricing-calculator">
        <label>
          Number of Nights:
          <input
            type="number"
            value={nights}
            onChange={handleNightsChange}
            min="1"
            className="nights-input"
          />
        </label>
        <h3>Total Price: ${totalPrice}</h3>
        <button className="book-button">Book Now</button>
      </div>
    </div>
  );
};

export default TouristDestination;