import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: String,
  contactInfo: String,
  status: String,
});

export default mongoose.model("Customer", customerSchema);
