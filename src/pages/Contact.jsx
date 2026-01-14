import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      return setError("All fields are required.");
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      return setError("Please enter a valid email address.");
    }

    const savedMessages =JSON.parse(localStorage.getItem("contactMessages")) || [];

    savedMessages.push({
      ...form,
      date: new Date().toISOString()
    });

    localStorage.setItem(
      "contactMessages",
      JSON.stringify(savedMessages)
    );

    setSuccess("Your message has been sent successfully.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="static-page contact-page">

      <div className="contact-header">
        <h2>Contact Us</h2>
        <p>
          Have a question, feedback, or suggestion?  
          We’d love to hear from you.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>

        {error && <div className="form-error">{error}</div>}
        {success && <div className="form-success">{success}</div>}

        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
        />

        <label>Message</label>
        <textarea
          name="message"
          rows="5"
          placeholder="Write your message here..."
          value={form.message}
          onChange={handleChange}
        />

        <button type="submit">
          Send Message
        </button>

      </form>
    </div>
  );
}
