import React, { useState, useRef, useEffect } from "react";
import { sendEnquiry } from "../api/api";

const ContactUsSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState("");
  const timeoutRef = useRef(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // clear previous timer if exists
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await sendEnquiry(formData);
      setSuccessMessage("Thank you! Your message has been sent successfully.");
      setFormData({ name: "", email: "", phone: "", message: "" });

      // auto remove after 3 seconds
      timeoutRef.current = setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      alert("Something went wrong!");
    }
  };

  // cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit} className="p-8 shadow-xl rounded-xl space-y-3">

        {successMessage && (
          <p className="text-green-600 text-center font-medium">
            {successMessage}
          </p>
        )}

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          required
          className="border p-2 w-full"
        />

        <input
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          required
          className="border p-2 w-full"
        />

        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone"
          required
          className="border p-2 w-full"
        />

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Message"
          required
          className="border p-2 w-full"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          Send
        </button>
      </form>
    </section>
  );
};

export default ContactUsSection;
