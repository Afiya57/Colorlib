import React from "react";
import "./contactPage.css";

const ContactForm = () => {
  return (
    <section className="contact-section">
      <div className="overlay">
        <div className="contact-box">
          <h2 className="contact-heading">Contact Us</h2>
          <form className="contact-form">
            <div className="row">
              <input type="text" placeholder="First Name" required />
              <input type="text" placeholder="Last Name" required />
            </div>
            <input type="email" placeholder="Email" required />
            <input type="text" placeholder="Subject" required />
            <textarea placeholder="Message" rows="5" required></textarea>
            <button type="submit" className="send-btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;