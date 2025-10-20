import React from 'react'
import "./about.css";
function about() {
  return (
    <div>
      <section class="about-section">
        <div class="about-container">
          <div class="about-image">
            <img src="/images/undraw_bookmarks_r6up.svg" alt="About Illustration"/>
          </div>
          <div class="about-content">
            <h2>About Us</h2>
            <h3>Our Mission</h3>
            <p>
              Eos cumque optio dolores excepturi rerum temporibus magni 
              cum laudantium. Voluptatem blanditiis dolorem amet delectus!
              At maiores iusto quae.
            </p>
            <ul class="mission-list">
              <li>Labore quam est esse</li>
              <li>Ad at tempore</li>
              <li>Labore enim quasi a modi</li>
            </ul>
            <button class="learn-btn">Learn More</button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default about
