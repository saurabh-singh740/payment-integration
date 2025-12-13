const ProductModel = require("../models/product.model");
const Razorpay = require("razorpay");
const PaymentModel = require("../models/payment.model");
const crypto = require("crypto");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// ================= CREATE ORDER =================
async function createOrder(req, res) {
  try {
    const product = await ProductModel.findOne();
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // 🔥 product.price.amount is already in PAISA
    const options = {
      amount: product.price.amount,
      currency: product.price.currency,
    };

    const order = await razorpay.orders.create(options);

    const newPayment = await PaymentModel.create({
      orderId: order.id,
      price: {
        amount: order.amount,
        currency: order.currency,
      },
      status: "pending",
    });

    res.status(201).json({
      order,
      payment: newPayment,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating order" });
  }
}

// ================= VERIFY PAYMENT =================
async function verifyPayment(req, res) {
  try {
    const {
      razorpayOrderId,
      razorpayPaymentId,
      signature,
    } = req.body;

    if (!razorpayOrderId || !razorpayPaymentId || !signature) {
      return res.status(400).json({ message: "Missing payment details" });
    }

    // 🔐 Signature verification (OFFICIAL WAY)
    const body = razorpayOrderId + "|" + razorpayPaymentId;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== signature) {
      return res.status(400).json({ message: "Invalid signature" });
    }

    const payment = await PaymentModel.findOne({ orderId: razorpayOrderId });

    if (!payment) {
      return res.status(404).json({ message: "Payment record not found" });
    }

    payment.paymentId = razorpayPaymentId;
    payment.signature = signature;
    payment.status = "completed";

    await payment.save();

    res.json({ status: "success" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error verifying payment" });
  }
}

module.exports = { createOrder, verifyPayment };
