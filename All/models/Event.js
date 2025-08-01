const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  name: String,
  startDate: String,
  endDate: String,
  startTime: String,
  endTime: String,
  location: String,
  email: String,
  image: String,
  expiresAt: { type: Date, index: { expires: 0 } }, // Auto-remove expired events
});

// Calculate expiration time dynamically (convert endDate & endTime into a single Date object)
eventSchema.pre("save", function (next) {
  const [year, month, day] = this.endDate.split("-").map(Number);
  const [hours, minutes] = this.endTime.split(":").map(Number);
  this.expiresAt = new Date(year, month - 1, day, hours, minutes);
  next();
});

module.exports = mongoose.model("Event", eventSchema);
