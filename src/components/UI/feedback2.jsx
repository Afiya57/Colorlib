import React from 'react';
import "./feedback2.css";  

function Feedback2() {
  return (
    <div>
      <section className="feedback-section">
        <div className="text-content">
          <h1>Communicate and gather feedback</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem culpa veniam architecto autem molestias corrupti officia veritatis.</p>

          <div className="testimonial">
            <img src="/images/person_1.jpg.webp" alt="Profile Picture" className="profile-pic" />
            <div className="testimonial-text">
              <h3>Kimberly Gush</h3>
              <p className="role">Co-Founder, XYZ Inc.</p>
              <p className="quote">"Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus vitae ipsa asperiores inventore aperiam iure."</p>
            </div>
          </div>
        </div>

        <div className="illustration">
          <div className="person"><img src="/images/undraw_metrics_gtu7.svg" alt="Chart Picture" className="Chart-pic" /></div>
          <div className="tablet">
            <div className="bar" style={{ width: "40%" }}></div>
            <div className="bar" style={{ width: "60%" }}></div>
            <div className="bar" style={{ width: "75%" }}></div>
            <div className="bar" style={{ width: "90%" }}></div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Feedback2;
