import React, { useState } from "react";
import { sendEnquiry } from "../api/api";

const ContactUsSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await sendEnquiry(formData);
      setSuccessMessage("Thank you! Your message has been sent successfully.");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch {
      alert("Something went wrong!");
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit} className="p-8 shadow-xl rounded-xl">
        {successMessage && <p className="text-green-600">{successMessage}</p>}

        <input name="name" value={formData.name} onChange={handleChange} />
        <input name="email" value={formData.email} onChange={handleChange} />
        <input name="phone" value={formData.phone} onChange={handleChange} />
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
        />

        <button type="submit">Send</button>
      </form>
    </section>
  );
};

export default ContactUsSection;
