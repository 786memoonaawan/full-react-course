import React from 'react'
import "./About.css";
function about() {
  return (
    <div>
      <section class="about-section">
        <div class="about-container">
          {/* <!-- Left Side Illustration --> */}
          <div class="about-image">
            <img src="src/assets/undraw_bookmarks_r6up.svg" alt="About Illustration"/>
          </div>
          {/* <!-- Right Side Content --> */}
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