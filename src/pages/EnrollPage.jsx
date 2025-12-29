import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const EnrollPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const course = location.state?.course;

  const [accommodations, setAccommodations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [paymentMode, setPaymentMode] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    country: "",
    accommodationId: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/admin/accommodations")
      .then((res) => setAccommodations(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (!course) {
    return <p className="text-center mt-20">No course selected.</p>;
  }

  const selectedAccommodation = accommodations.find(
    (a) => a.id === Number(formData.accommodationId)
  );

  const coursePrice = course.price || 0;
  const accommodationPrice = selectedAccommodation?.price || 0;
  const totalPrice = coursePrice + accommodationPrice;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:8080/api/enrollments", {
        ...formData,
        courseId: course.id,
        paymentMode,
        paymentStatus: paymentMode === "PAY_LATER" ? "PENDING" : "PAID",
      });
      navigate("/thank-you");
    } catch (err) {
      alert("Something went wrong. Please try again.");
    }
  };

  if (loading) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  return (
    <section className="min-h-screen bg-stone-50 dark:bg-gray-900 py-20 px-4">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-10 space-y-10">

        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl font-serif font-semibold">
            Join {course.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Begin your journey of self-discovery and inner balance 🌿
          </p>
        </div>

        {/* Personal Info */}
        <div className="space-y-6">
          <h2 className="text-xl font-medium">Your Details</h2>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full p-4 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-4 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone / WhatsApp"
            value={formData.phone}
            onChange={handleChange}
            className="w-full p-4 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />

          <input
            type="text"
            name="country"
            placeholder="Country"
            value={formData.country}
            onChange={handleChange}
            className="w-full p-4 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {/* Accommodation */}
        <div className="space-y-4">
          <h2 className="text-xl font-medium">Stay Preference</h2>
          <select
            name="accommodationId"
            value={formData.accommodationId}
            onChange={handleChange}
            className="w-full p-4 rounded-xl border border-stone-300"
          >
            <option value="">No accommodation</option>
            {accommodations.map((acc) => (
              <option key={acc.id} value={acc.id}>
                {acc.type} — ₹{acc.price}
              </option>
            ))}
          </select>
        </div>

        {/* Price */}
        <div className="bg-stone-100 dark:bg-gray-700 rounded-2xl p-6 space-y-2">
          <h3 className="font-medium text-lg">Investment</h3>
          <p>Course: ₹{coursePrice}</p>
          <p>Stay: ₹{accommodationPrice}</p>
          <hr />
          <p className="text-xl font-semibold">Total: ₹{totalPrice}</p>
        </div>

        {/* Payment */}
        <div className="space-y-4">
          <h2 className="text-xl font-medium">Payment</h2>
          <div className="flex gap-4">
            <button
              onClick={() => setPaymentMode("PAY_LATER")}
              className={`flex-1 py-3 rounded-xl border ${
                paymentMode === "PAY_LATER"
                  ? "bg-amber-400 text-black"
                  : "border-stone-300"
              }`}
            >
              Pay Later
            </button>
            <button
              onClick={() => setPaymentMode("ONLINE")}
              className={`flex-1 py-3 rounded-xl border ${
                paymentMode === "ONLINE"
                  ? "bg-amber-400 text-black"
                  : "border-stone-300"
              }`}
            >
              Pay Now
            </button>
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full py-4 rounded-full bg-amber-500 text-white text-lg font-medium hover:bg-amber-600 transition"
        >
          Complete Enrollment 🌿
        </button>

      </div>
    </section>
  );
};

export default EnrollPage;
