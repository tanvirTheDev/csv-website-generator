import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Hero Section */}
      <section className="hero">
        <h1>[[ Quick | Fast | Speedy ]] delivery service in dhaka.</h1>
        <p>{{ description }}</p>
        <button className="cta-button">Get Started</button>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>
        <div className="contact-info">
          <p><strong>Phone:</strong> {{ phone }}</p>
          <p><strong>Address:</strong> {{ address }}</p>
        </div>
      </section>
    </div>
  );
}

export default App;
