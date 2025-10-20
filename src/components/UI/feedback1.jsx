import React from "react";
import "./feedback1.css";
function App() {
  return (
    <div className="section-container">
      <div className="left">
        <img src= "/images/undraw_gift_card_6ekc.svg" alt="Illustration of woman" className="woman-img" />
      </div>

      <div className="right">
        <h1>Communicate and<br />gather feedback</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem neque nisi architecto autem molestias corrupti officia veniam.
        </p>

        <div className="testimonial-card">
          <div className="user-info">
            <img src= "/images/person_4.jpg.webp" alt="User" className="user-img" />
            <div>
              <h3>Grey Simpson</h3>
              <p>Co-Founder, XYZ Inc.</p>
            </div>
          </div>
          <blockquote>
            “Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus vitae ipsa asperiores inventore aperiam iure?”
          </blockquote>
        </div>
      </div>
    </div>
  );
}

export default App;