const express = require("express");
const router = express.Router();

// Temporary in-memory storage
let payments = [];
let idCounter = 1;

// ✅ Add new payment record
router.post("/add", (req, res) => {
  const data = req.body;

  const newPayment = {
    id: idCounter++,
    ...data,
  };

  payments.push(newPayment);

  res.json({ message: "Record added successfully", data: newPayment });
});

// ✅ Get all records
router.get("/all", (req, res) => {
  res.json(payments);
});

// ✅ Update record
router.put("/update/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = payments.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Record not found" });
  }

  payments[index] = { ...payments[index], ...req.body };

  res.json({ message: "Record updated", data: payments[index] });
});

// ✅ Delete record
router.delete("/delete/:id", (req, res) => {
  const id = parseInt(req.params.id);
  payments = payments.filter(p => p.id !== id);

  res.json({ message: "Record deleted" });
});

module.exports = router;