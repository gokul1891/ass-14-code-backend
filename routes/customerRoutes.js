import express from "express";
import Customer from "../models/Customer.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE
router.post("/", protect, async (req, res) => {
  const customer = await Customer.create(req.body);
  res.json(customer);
});

// READ
router.get("/", protect, async (req, res) => {
  const customers = await Customer.find();
  res.json(customers);
});

// DELETE
router.delete("/:id", protect, async (req, res) => {
  await Customer.findByIdAndDelete(req.params.id);
  res.json({ message: "Customer Deleted" });
});

export default router;
