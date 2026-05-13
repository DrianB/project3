import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <section className="home-page">
      <div className="home-hero">
        <h1>Welcome to Monreal Catering</h1>
        <p>
          Delicious menus, attentive service, and unforgettable events made easy.
          We bring fresh food and warm hospitality to every gathering.
        </p>
        <div className="home-features">
          <div className="feature-card">
            <h2>Custom Menus</h2>
            <p>Seasonal dishes tailored for weddings, corporate events, and private parties.</p>
          </div>
          <div className="feature-card">
            <h2>Trusted Service</h2>
            <p>Experienced staff who support every detail from setup to cleanup.</p>
          </div>
          <div className="feature-card">
            <h2>Local Ingredients</h2>
            <p>Fresh, locally sourced produce and premium ingredients for every meal.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
