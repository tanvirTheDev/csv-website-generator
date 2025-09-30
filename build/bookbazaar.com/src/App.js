import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Hero Section */}
      <section className="hero">
        <h1>Fast delivery service in dhaka.</h1>
        <p>Buy and sell books online</p>
        <button className="cta-button">Get Started</button>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>
        <div className="contact-info">
          <p><strong>Phone:</strong> 01911223344</p>
          <p><strong>Address:</strong> Shop 22, New Market, Chittagong</p>
        </div>
      </section>
    </div>
  );
}

export default App;
