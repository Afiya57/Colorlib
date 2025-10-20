import React from "react";
import "./hero.css";
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Make Your Business More Profitable</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam
          assumenda ea quo cupiditate facere deleniti fuga officia.
        </p>
        <button className="btn">Get Started</button>
      </div>
      <div className="hero-image">
        <img src= "/images/undraw_investing_7u74.svg" alt="Business Growth Chart" />
      </div>
    </section>
  );
}