const mongoose = require("mongoose");

// ✅ ITEM SCHEMA
const itemSchema = new mongoose.Schema({
  description: String,
  quantity: Number,
  price: Number,
});

// ✅ MAIN INVOICE SCHEMA
const invoiceSchema = new mongoose.Schema(
  {
    // 👤 USER
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // 🧾 NEW FIELDS
    invoiceNo: {
      type: String,
      default: "INV-001",
    },

    date: {
      type: String,
    },

    // 🏢 FROM (BUSINESS)
    from: {
      name: String,
      email: String,
      address: String,
      phone: String,
    },

    // 👤 TO (CLIENT)
    to: {
      name: String,
      address: String,
      phone: String,
    },

    // 📦 ITEMS
    items: [itemSchema],

    // 💰 TOTAL
    total: Number,

    // 🖼 LOGO (BASE64 OR URL)
    logo: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Invoice", invoiceSchema);