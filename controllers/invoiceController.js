const Invoice = require("../models/Invoice");

// ✅ CREATE INVOICE
exports.createInvoice = async (req, res) => {
  try {
    const {
      invoiceNo,
      date,
      from,
      to,
      items,
      logo, // ✅ NEW
    } = req.body;

    // ✅ CALCULATE TOTAL SAFELY
    const total = items.reduce(
      (acc, item) => acc + item.quantity * item.price,
      0
    );

    const invoice = await Invoice.create({
      user: req.user.id,
      invoiceNo,
      date,
      from,
      to,
      items,
      total,
      logo, // ✅ SAVE LOGO
    });

    res.json({ success: true, invoice });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ GET ALL INVOICES
exports.getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({
      user: req.user.id,
    }).sort({ createdAt: -1 }); // ✅ latest first

    res.json(invoices);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};