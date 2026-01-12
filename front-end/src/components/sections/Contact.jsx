import React, { useState } from "react";
import axios from "axios";

const Contact = () => {
  // الحالة لتخزين القيم
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState(""); // حالة النجاح أو الفشل

  // لتحديث القيم عند الكتابة
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // عند الإرسال
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/contacts", formData);
      if (res.status === 201) {
        setStatus("Message sent successfully!");
        setFormData({ username: "", email: "", phone: "", message: "" }); // إعادة تعيين الحقول
      }
    } catch (err) {
      console.error(err);
      setStatus("Error sending message.");
    }
  };

  return (
    <section className="contact section" id="contact">
      <h2 className="section-title" data-heading="Get in Touch">Contact me</h2>

      <div className="contact-container container grid">
        <div className="contact-content">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="input-container">
              <input
                type="text"
                className="input"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />
              <label>Username</label>
              <span>Username</span>
            </div>

            <div className="input-container">
              <input
                type="email"
                className="input"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <label>Email</label>
              <span>Email</span>
            </div>

            <div className="input-container">
              <input
                type="tel"
                className="input"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
              <label>Phone</label>
              <span>Phone</span>
            </div>

            <div className="input-container textarea">
              <textarea
                className="input"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
              <label>Message</label>
              <span>Message</span>
            </div>

            <button type="submit" className="button">
              <i className="uil uil-navigator button-icon"></i>
              Send Message
            </button>
          </form>

          {status && <p style={{ marginTop: "10px" }}>{status}</p>}
        </div>
      </div>
    </section>
  );
};

export default Contact;

