import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Hero Section */}
      <section className="hero">
        <h1>Quick delivery service in dhaka.</h1>
        <p>Your trusted tech partner</p>
        <button className="cta-button">Get Started</button>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>
        <div className="contact-info">
          <p><strong>Phone:</strong> 01898765432</p>
          <p><strong>Address:</strong> Level 4, Block B, Dhanmondi, Dhaka</p>
        </div>
      </section>
    </div>
  );
}

export default App;
