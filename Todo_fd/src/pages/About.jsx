import React from 'react';
import '../styles/style.css'; // Add this line to link the CSS

export default function About() {
  return (
    <div className="about-container">
      <h2 className="about-title">About This App</h2>
      <p className="about-description">
        This is a simple and elegant Todo application built using <span>React</span> for the frontend
        and <span>Spring Boot</span> for the backend. It helps users manage their daily tasks efficiently
        with a clean and responsive interface.
      </p>
    </div>
  );
}
