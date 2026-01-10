import React, { useState, useRef, useEffect } from "react";
import contactBg from "../assets/yoga04.jpg";
import { sendEnquiry } from "../api/api";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const timeoutRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");

    // Clear any previous timer
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      await sendEnquiry(formData);
      setSuccessMessage("Thank you! Your message has been sent successfully.");
      setFormData({ name: "", email: "", phone: "", message: "" });

      // Auto hide after 3 seconds
      timeoutRef.current = setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

    } catch (error) {
      console.error(error);
      alert(
        error?.response?.data?.message ||
          "Something went wrong. Please try again!"
      );
    } finally {
      setLoading(false);
    }
  };

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <section
      id="contact"
      className="relative w-full min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-50 via-white to-blue-100 px-6 md:px-16 pt-24"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${contactBg})` }}
      />

      <div className="relative max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-12">
        {/* CONTACT FORM */}
        <form
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-3xl p-8 space-y-1 w-full max-w-md mx-auto shadow-2xl bg-gradient-to-br from-blue-50 via-white to-blue-100 border border-white/30 backdrop-blur-xl order-1 md:order-2"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 via-purple-500/10 to-pink-500/10 pointer-events-none" />

          <div className="relative z-10 space-y-5">
            {successMessage && (
              <div className="bg-green-100 text-green-900 p-3 rounded-md text-center shadow-md transition-all">
                {successMessage}
              </div>
            )}

            <h2 className="text-3xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500">
              Contact Us
            </h2>

            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Your email address"
              className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <input
              type="text"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone number"
              className="w-full p-3 rounded-xl border focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <textarea
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              className="w-full p-3 h-28 rounded-xl border resize-none focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 hover:from-purple-500 hover:to-orange-500 transition-all duration-300 shadow-lg disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message 📨"}
            </button>
          </div>
        </form>

        {/* MAP */}
        <div className="w-full h-[420px] rounded-3xl overflow-hidden shadow-2xl border border-white/30 order-2 md:order-1">
          <iframe
            title="Yoga Peeth Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3381.452716430075!2d77.29825207513756!3d30.08619708186578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3909039cb567f8cd%3A0x9f37b0f0d2f43228!2sRishikesh%2C%20Uttarakhand%2C%20India!5e0!3m2!1sen!2sin!4v1702273813620!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="filter grayscale contrast-110 hover:filter-none transition-all duration-500"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
