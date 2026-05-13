import React from 'react';
import './Services.css';

const Services = () => {
  const offerings = [
    {
      title: 'Full-Event Catering',
      description: 'Complete event planning support with custom menus, professional staff, plated service or buffet options, and seamless execution from start to finish.',
    },
    {
      title: 'Classic Buffet Setup',
      description: 'A beautifully arranged buffet with fresh hot dishes, sides, salads, and breads, designed for easy self-service and guest satisfaction.',
    },
    {
      title: 'Packed Meals',
      description: 'Individually packaged meals for on-the-go comfort and convenience, ideal for team lunches, school events, and outdoor gatherings.',
    },
    {
      title: 'Party Tray Delivery',
      description: 'Tray delivery service with ready-to-serve platters, appetizers, sandwiches, and desserts for quick setup and guest-friendly sharing.',
    },
  ];

  return (
    <section className="services-page">
      <div className="services-header">
        <h2>Our Catering Services</h2>
        <p>
          Whether you need an elegant full event, a casual buffet, individually packed meals, or a tray drop-off, our catering options
          are designed to make every gathering delicious and effortless.
        </p>
      </div>

      <div className="service-grid">
        {offerings.map((service) => (
          <article key={service.title} className="service-card">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
