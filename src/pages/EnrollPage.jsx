import React, { useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { enrollCourse } from "../api/api";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EnrollPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const course = state?.course;
  const selectedAccommodation = state?.selectedAccommodation;

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [userInfo, setUserInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    country: "",
  });

  const [errors, setErrors] = useState({});
  const [paymentMode, setPaymentMode] = useState("PAY_NOW");

  if (!course)
    return (
      <p className="pt-40 text-center text-red-600">Course not selected.</p>
    );

  const durationDays = useMemo(() => {
    if (!course?.duration) return 0;
    const text = course.duration.toLowerCase();
    const num = parseInt(text.replace(/\D/g, "")) || 0;
    if (text.includes("week")) return num * 7;
    if (text.includes("month")) return num * 30;
    return num;
  }, [course.duration]);

  const coursePrice = Number(course.price || 0);
  const accommodationCost = useMemo(() => {
    if (!selectedAccommodation) return 0;
    return Number(selectedAccommodation.price || 0) * durationDays;
  }, [selectedAccommodation, durationDays]);

  const totalPrice = coursePrice + accommodationCost;

  const validateUserInfo = () => {
    const newErrors = {};
    if (!userInfo.fullName.trim()) newErrors.fullName = "Required";
    if (!userInfo.email.trim()) newErrors.email = "Required";
    if (!userInfo.phone.trim()) newErrors.phone = "Required";
    if (!userInfo.gender) newErrors.gender = "Required";
    if (!userInfo.country) newErrors.country = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEnrollment = async () => {
    const payload = {
      fullName: userInfo.fullName,
      email: userInfo.email,
      phone: userInfo.phone,
      gender: userInfo.gender,
      country: userInfo.country,
      courseId: Number(course.id),
      courseTitle: course.title,
      courseDuration: course.duration,
      coursePrice,
      accommodationId: selectedAccommodation
        ? Number(selectedAccommodation.id)
        : null,
      accommodationType: selectedAccommodation
        ? selectedAccommodation.type
        : null,
      accommodationPricePerDay: selectedAccommodation
        ? Number(selectedAccommodation.price)
        : 0,
      paymentMode,
      totalPrice,
    };

    try {
      setLoading(true);
      await enrollCourse(payload);

      // Show toast success
      toast.success("Enrollment successful!");

      // Show success modal
      setShowSuccessModal(true);

      // auto redirect after 3 seconds
      setTimeout(() => {
        setShowSuccessModal(false);
        navigate("/");
      }, 3000);
    } catch (err) {
      console.error("Enrollment failed:", err.response?.data || err.message);
      toast.error("Enrollment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400";

  return (
    <PayPalScriptProvider
      options={{ "client-id": "YOUR_PAYPAL_CLIENT_ID", currency: "INR" }}
    >
      <ToastContainer />
      <section className="min-h-screen bg-gray-100 pt-20 pb-20 px-6 relative">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {/* LEFT FORM */}
          <div className="md:col-span-2 bg-white p-8 rounded-xl shadow">
            {step === 1 && (
              <>
                <h2 className="text-3xl font-bold mb-6">User Information</h2>
                {["fullName", "email", "phone", "country"].map((field) => (
                  <div key={field} className="mb-4">
                    <input
                      placeholder={field.replace(/^\w/, (c) => c.toUpperCase())}
                      value={userInfo[field]}
                      onChange={(e) =>
                        setUserInfo({ ...userInfo, [field]: e.target.value })
                      }
                      className={`${inputClass} ${
                        errors[field] ? "border-red-500" : ""
                      }`}
                    />
                  </div>
                ))}

                <select
                  value={userInfo.gender}
                  onChange={(e) =>
                    setUserInfo({ ...userInfo, gender: e.target.value })
                  }
                  className={`${inputClass} mb-6 ${
                    errors.gender ? "border-red-500" : ""
                  }`}
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>

                <button
                  onClick={() => validateUserInfo() && setStep(2)}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg"
                >
                  Next
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-3xl font-bold mb-6">Payment</h2>
                <label className="block mb-3">
                  <input
                    type="radio"
                    checked={paymentMode === "PAY_NOW"}
                    onChange={() => setPaymentMode("PAY_NOW")}
                  />{" "}
                  Pay Now
                </label>
                <label className="block mb-6">
                  <input
                    type="radio"
                    checked={paymentMode === "PAY_LATER"}
                    onChange={() => setPaymentMode("PAY_LATER")}
                  />{" "}
                  Pay Later
                </label>

                <div className="flex flex-col gap-4">
                  
                  {/* Pay Later Button */}
                  {paymentMode === "PAY_LATER" && (
                    <button
                      onClick={handleEnrollment}
                      disabled={loading}
                      className="px-8 py-3 bg-green-600 text-white rounded-lg"
                    >
                      {loading ? "Processing..." : "Confirm Enrollment"}
                    </button>
                  )}

                  {/* Pay Now - PayPal Button */}
                  {paymentMode === "PAY_NOW" && (
                    <div className="mt-4 w-full">
                      <PayPalButtons
                        style={{ layout: "vertical" }}
                        createOrder={(data, actions) => {
                          return actions.order.create({
                            purchase_units: [
                              {
                                amount: {
                                  value: totalPrice.toString(),
                                },
                              },
                            ],
                          });
                        }}
                        onApprove={async (data, actions) => {
                          const details = await actions.order.capture();
                          toast.success("Payment successful!");
                          await handleEnrollment();
                        }}
                        onError={(err) => {
                          console.error("PayPal payment error:", err);
                          toast.error("Payment failed. Please try again.");
                        }}
                      />
                    </div>
                  )}
               <button
                    onClick={() => setStep(1)}
                    className="px-6 py-3 bg-gray-300 rounded-lg"
                  >
                    Back
                  </button>

                </div>
              </>
            )}
          </div>

          {/* RIGHT SUMMARY */}
          <div className="bg-white p-6 rounded-xl shadow h-fit">
            <h3 className="text-xl font-bold mb-4">Price Summary</h3>

            <div className="flex justify-between">
              <span>
                {course.title} ({course.duration})
              </span>
              <span>₹{coursePrice}</span>
            </div>

            {selectedAccommodation && (
              <div className="flex justify-between mt-2">
                <span>
                  {selectedAccommodation.type} ({durationDays} days)
                </span>
                <span>₹{accommodationCost}</span>
              </div>
            )}

            <hr className="my-4" />

            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>
          </div>
        </div>

        {/* SUCCESS MODAL */}
        {showSuccessModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white p-10 rounded-xl shadow-lg text-center max-w-sm">
              <h2 className="text-2xl font-bold mb-4 text-green-600">
                Enrollment Successful!
              </h2>
              <p className="mb-4">
                You will be redirected to the homepage shortly.
              </p>
              <button
                onClick={() => {
                  setShowSuccessModal(false);
                  navigate("/");
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg"
              >
                Go Now
              </button>
            </div>
          </div>
        )}
      </section>
    </PayPalScriptProvider>
  );
};

export default EnrollPage;
