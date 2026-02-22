const express = require("express");
const router = express.Router();

// Temporary storage
let fees = [];
let idCounter = 1;

// ✅ Add new fee record
router.post("/add", (req, res) => {
  const data = req.body;

  const newFee = {
    id: idCounter++,
    ...data,
  };

  fees.push(newFee);

  res.json({ message: "Fee record added", data: newFee });
});

// ✅ Get all fee records
router.get("/all", (req, res) => {
  res.json(fees);
});

// ✅ Update fee record
router.put("/update/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = fees.findIndex(f => f.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Record not found" });
  }

  fees[index] = { ...fees[index], ...req.body };

  res.json({ message: "Fee record updated", data: fees[index] });
});

// ✅ Delete fee record
router.delete("/delete/:id", (req, res) => {
  const id = parseInt(req.params.id);
  fees = fees.filter(f => f.id !== id);

  res.json({ message: "Fee record deleted" });
});

module.exports = router;