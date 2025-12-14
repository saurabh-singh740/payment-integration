import React from "react";
import axios from "axios";

function PaymentButton() {
  const handlePayment = async () => {
    try {
      // Step 1: Create order on backend
      const { data: order } = await axios.post("http://localhost:3000/api/payments/create-order", {
      });

      // Step 2: Razorpay options
      const options = {
        key: "rzp_test_RrCvxaZaOSw5bN", // from .env (frontend can use only key_id)
        amount: order.order.amount, // amount is already in paise from backend
        currency: order.order.currency,
        name: "My Company",
        description: "Test Transaction",
        order_id: order.order.id,
       handler: async function (response) {
  try {
    await axios.post("http://localhost:3000/api/payments/verify", {
      razorpayOrderId: response.razorpay_order_id,
      razorpayPaymentId: response.razorpay_payment_id,
      signature: response.razorpay_signature,
    });

    alert("Payment successful!");
  } catch (err) {
    console.error(err.response?.data || err.message);
    alert("Payment verification failed!");
  }
},

        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9999999999"
        },
        theme: {
          color: "#3399cc"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <button onClick={handlePayment} style={{ padding: "10px 20px", background: "#3399cc", color: "#fff", border: "none", borderRadius: "5px" }}>
      Pay Now
    </button>
  );
}

export default PaymentButton;