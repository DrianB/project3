import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about-page">
      <div className="about-content">
        <h1>About Us</h1>
        <p>
          At MONREAL, we believe that every great occasion begins with an exceptional meal. Named with a commitment to quality and elegance, our catering service is dedicated to turning your milestones into unforgettable culinary experiences.
        </p>

        <h2>Why Choose Us? </h2>
        <p>Customer Satisfaction: Your happiness is our priority, and we go the extra mile to exceed expectations every time.</p>
        <p>Professional Service: Our experienced team ensures smooth, reliable service from preparation to presentation, so you can focus on enjoying your event.</p>
        <p>Timely & Reliable: We value your time—our team is committed to punctual delivery and efficient setup for a stress-free event.</p>
        

        <h2>Our motto</h2>
        <blockquote className="about-motto">"Good food. Good mood. Delivered with care."</blockquote>
      </div>
    </section>
  );
};

export default About;
