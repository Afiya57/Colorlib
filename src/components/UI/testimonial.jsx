import React from 'react'
import './testimonial.css';
function testimonial() {
  return (
    <div>
     <section className="testimonials">
    <div className="container">
      <h2>Testimonials</h2>
      <div className="testimonial-card">
        <img src="\images\person_2.jpg.webp" alt="Robert Aguilar" className="testimonial-img" />
        <p className="testimonial-text">
          “Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur unde 
          reprehenderit aperiam quaerat fugiat repudiandae explicabo animi minima fuga 
          beatae illum eligendi incidunt consequatur. Amet dolores excepturi earum unde iusto.”
        </p>
        <h4 className="testimonial-name">Robert Aguilar</h4>
        <div className="dots">
          <span className="dot"></span>
          <span className="dot active"></span>
          <span className="dot"></span>
        </div>
      </div>
    </div>
  </section> 
    </div>
  )
}

export default testimonial