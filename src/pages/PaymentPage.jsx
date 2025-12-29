import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { amount, enrollment } = location.state || {};

  useEffect(() => {
    if (!amount || !enrollment) {
      alert("Invalid payment data.");
      navigate("/"); // redirect if no data
      return;
    }

    // Load PayPal button dynamically
    const script = document.createElement("script");
    script.src = `https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID&currency=INR`;
    script.addEventListener("load", () => {
      window.paypal.Buttons({
        createOrder: (data, actions) => {
          return actions.order.create({
            purchase_units: [{ amount: { value: amount.toString() } }],
          });
        },
        onApprove: (data, actions) => {
          return actions.order.capture().then(async () => {
            try {
              // Update enrollment status to PAID
              await axios.put(`http://localhost:8080/api/enrollments/${enrollment.id}`, {
                ...enrollment,
                paymentStatus: "PAID",
              });
              alert("Payment successful!");
              navigate("/"); // redirect after payment
            } catch (err) {
              console.error(err);
              alert("Payment successful but failed to update enrollment!");
            }
          });
        },
        onError: (err) => {
          console.error(err);
          alert("PayPal payment failed!");
        },
      }).render("#paypal-button-container");
    });

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [amount, enrollment, navigate]);

  return (
    <div className="max-w-2xl mx-auto py-16 px-6 text-center">
      <h1 className="text-3xl font-bold mb-8">Complete Your Payment</h1>
      <p className="mb-4">Amount to pay: <strong>₹{amount}</strong></p>
      <div id="paypal-button-container"></div>
    </div>
  );
};

export default PaymentPage;
