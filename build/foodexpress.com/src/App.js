import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Hero Section */}
      <section className="hero">
        <h1>Speedy delivery service in dhaka.</h1>
        <p>Delicious meals delivered fast</p>
        <button className="cta-button">Get Started</button>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>
        <div className="contact-info">
          <p><strong>Phone:</strong> 01712345678</p>
          <p><strong>Address:</strong> House 12, Road 5, Banani, Dhaka</p>
        </div>
      </section>
    </div>
  );
}

export default App;
